import json
import re

# Load skills database
with open("data/skills.json", "r") as file:
    SKILLS = json.load(file)


def extract_skills(text):
    found = []

    for skill in SKILLS:
        if re.search(r"\b" + re.escape(skill) + r"\b", text, re.IGNORECASE):
            found.append(skill)

    return sorted(list(set(found)))


def extract_email(text):
    match = re.search(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", text)
    return match.group() if match else None


def extract_phone(text):
    match = re.search(r"(\+91[\s-]?)?[6-9]\d{9}", text)
    return match.group() if match else None


def extract_name(text):
    lines = text.split("\n")

    for line in lines:
        line = line.strip()

        if (
            len(line) > 2
            and len(line.split()) <= 4
            and not any(char.isdigit() for char in line)
            and "@" not in line
        ):
            return line

    return "Not Found"