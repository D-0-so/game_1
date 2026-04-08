#!/usr/bin/env python3
import random
import time

class SuperHeart:
    def __init__(self, name):
        self.name = name
        self.love_messages = [
            "💖 ᠴᠢ ᠮᠢᠨᠢ ᠠᠮᠢᠳᠤᠷᠠᠯ ᠤᠨ ᠬᠠᠮᠭᠢᠶ᠋ᠢᠨ ᠭᠣᠶᠣ ᠺᠣᠳᠣ",
            "💕 ᠴᠢᠨᠦ ᠢᠨᠡᠡᠮᠰᠡᠭᠯᠡᠯ ᠮᠢᠨᠢ ᠥᠳᠥᠷ ᠢ ᠭᠡᠷᠡᠯᠲᠦᠯᠳᠦᠭ",
            "💘 ᠴᠠᠮᠳᠤ ᠬᠠᠶᠢᠷᠠᠯᠠᠬᠤ ᠪᠣᠯ ᠮᠢᠨᠢ ᠳᠤᠷᠠᠳᠠᠯ",
            "💗 ᠴᠢ ᠪᠣᠯ ᠮᠢᠨᠢ ᠬᠠᠮᠭᠢᠶ᠋ᠢᠨ ᠰᠠᠢᠬᠠᠨ ᠠᠯᠳᠠᠠ"
        ]
    
    def start_magic(self):
        print("="*60)
        print("🐍 PYTHON ХАЙРЫН СУПЕР КОД 🐍")
        print("="*60)
        
        for _ in range(15):
            msg = random.choice(self.love_messages)
            print(f"{msg} → {self.name}!")
            time.sleep(0.3)
        
        print("\n✨ Чи гайхалтай! ✨")
        return "Үүрд чинийх"

if __name__ == "__main__":
    heart = SuperHeart("Та")
    heart.start_magic()