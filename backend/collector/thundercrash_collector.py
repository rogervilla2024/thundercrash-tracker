"""
Thundercrash Data Collector
Collects round data from Thunderkick Thundercrash
"""

import asyncio
import json
import sqlite3
from datetime import datetime
from playwright.async_api import async_playwright
import hashlib
import os

DATABASE_PATH = os.getenv("DATABASE_PATH", "../api/thundercrash.db")

THUNDERCRASH_URLS = [
    # Add Thunderkick demo/casino URLs
]

class ThundercrashCollector:
    def __init__(self):
        self.db_conn = None

    def init_database(self):
        self.db_conn = sqlite3.connect(DATABASE_PATH)
        cursor = self.db_conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS thundercrash_rounds (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                round_id TEXT UNIQUE NOT NULL,
                multiplier REAL NOT NULL,
                thunder_bonus INTEGER DEFAULT 0,
                hash TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        cursor.execute("CREATE INDEX IF NOT EXISTS idx_thunder_mult ON thundercrash_rounds(multiplier)")
        self.db_conn.commit()

    def save_round(self, round_id: str, multiplier: float, thunder_bonus: bool = False, hash_value: str = None):
        try:
            cursor = self.db_conn.cursor()
            cursor.execute(
                "INSERT OR IGNORE INTO thundercrash_rounds (round_id, multiplier, thunder_bonus, hash) VALUES (?, ?, ?, ?)",
                (round_id, multiplier, 1 if thunder_bonus else 0, hash_value)
            )
            self.db_conn.commit()
            storm = self.get_storm_level(multiplier)
            bonus_str = " ⚡ THUNDER BONUS!" if thunder_bonus else ""
            print(f"[Thundercrash] Saved: {multiplier}x - {storm}{bonus_str}")
            return True
        except Exception as e:
            print(f"[Thundercrash] Error: {e}")
            return False

    def get_storm_level(self, multiplier: float) -> str:
        if multiplier >= 100: return "THUNDERSTRIKE!"
        elif multiplier >= 50: return "Supercell"
        elif multiplier >= 10: return "Thunder"
        elif multiplier >= 5: return "Lightning"
        elif multiplier >= 2: return "Storm"
        elif multiplier >= 1.5: return "Rain"
        return "Drizzle"

    async def handle_websocket(self, ws):
        print(f"[Thundercrash] WebSocket connected")
        def on_message(message):
            try:
                data = json.loads(message)
                msg_type = data.get("type") or data.get("action")
                if msg_type in ["crash", "thunder", "result"]:
                    mult = data.get("multiplier") or data.get("crashPoint")
                    rid = data.get("roundId") or hashlib.md5(datetime.now().isoformat().encode()).hexdigest()[:12]
                    bonus = data.get("thunderBonus") or data.get("bonus")
                    if mult: self.save_round(str(rid), float(mult), bonus, data.get("hash"))
                elif msg_type == "history":
                    for r in data.get("rounds", []):
                        if r.get("multiplier"):
                            self.save_round(str(r.get("id", "")), float(r.get("multiplier")), r.get("bonus"))
            except: pass
        ws.on("framereceived", lambda p: on_message(p))

    async def collect_from_url(self, url: str, duration_minutes: int = 60):
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await (await browser.new_context()).new_page()
            page.on("websocket", self.handle_websocket)
            try:
                await page.goto(url, wait_until="networkidle", timeout=60000)
            except:
                await browser.close()
                return
            end_time = datetime.now().timestamp() + (duration_minutes * 60)
            while datetime.now().timestamp() < end_time:
                await asyncio.sleep(10)
            await browser.close()

    async def run(self, duration_minutes: int = 60):
        self.init_database()
        if not THUNDERCRASH_URLS:
            print("[Thundercrash] No URLs configured")
            return
        await asyncio.gather(*[self.collect_from_url(url, duration_minutes) for url in THUNDERCRASH_URLS])
        if self.db_conn: self.db_conn.close()

if __name__ == "__main__":
    asyncio.run(ThundercrashCollector().run(60))
