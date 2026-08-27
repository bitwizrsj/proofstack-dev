import sqlite3

db_path = r'd:\rohit\proofstack-dev\dev.db'
try:
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute("SELECT name FROM sqlite_master WHERE type='table'")
    print(c.fetchall())
except Exception as e:
    print("Error:", e)
