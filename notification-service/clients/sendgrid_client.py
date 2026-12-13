import os, httpx


def send(email, subject, text):
    key = os.getenv("SENDGRID_API_KEY")
    if not key:
        print("Demo mail:", subject, flush=True)
        return
    response = httpx.post(
        "https://api.sendgrid.com/v3/mail/send",
        headers={"Authorization": f"Bearer {key}"},
        json={
            "from": {"email": os.environ["SENDGRID_FROM"]},
            "personalizations": [{"to": [{"email": email}]}],
            "subject": subject,
            "content": [{"type": "text/plain", "value": text}],
        },
        timeout=10,
    )
    response.raise_for_status()
