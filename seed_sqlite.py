import sqlite3
import uuid
import datetime

db_path = r'd:\rohit\proofstack-dev\dev.db'
conn = sqlite3.connect(db_path)
c = conn.cursor()

users = [
    ('alex.chen@example.com', 'alexc_dev', 'Alex Chen', 'Senior Backend Engineer', 890, 450, 920, 600, 780, 500, 850, 14, 42, 14500),
    ('sara.jenkins@example.com', 'sara_codes', 'Sara Jenkins', 'Fullstack Developer', 760, 880, 710, 540, 620, 700, 650, 5, 18, 11200),
    ('david.kim@example.com', 'dkim_algo', 'David Kim', 'Algorithmic Trader & Developer', 950, 300, 880, 720, 680, 400, 910, 28, 56, 16800),
    ('elena.rodriguez@example.com', 'elena_sec', 'Elena Rodriguez', 'Security Researcher', 820, 400, 790, 980, 850, 600, 770, 2, 12, 13400),
    ('marcus.johnson@example.com', 'marcus_j', 'Marcus Johnson', 'Cloud Architect', 710, 500, 820, 750, 930, 650, 890, 8, 22, 12100),
    ('chloe.wong@example.com', 'chloe_ui', 'Chloe Wong', 'Frontend Specialist', 680, 960, 450, 510, 420, 800, 580, 11, 31, 9800)
]

now = datetime.datetime.utcnow().isoformat() + "Z"

for u in users:
    c.execute("SELECT id FROM User WHERE email = ?", (u[0],))
    if c.fetchone() is None:
        c.execute("""
            INSERT INTO User (id, email, username, name, bio, debuggingScore, frontendScore, backendScore, securityScore, devopsScore, communicationScore, architectureScore, streakCurrent, streakLongest, rankTotalPoints, createdAt, role)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (str(uuid.uuid4()), u[0], u[1], u[2], u[3], u[4], u[5], u[6], u[7], u[8], u[9], u[10], u[11], u[12], u[13], now, 'USER'))

conn.commit()
conn.close()
print("Seeded fake users directly into SQLite!")
