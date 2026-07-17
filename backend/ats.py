from resume_parser import extract_skills

def calculate_ats_score(resume_text, job_description):
    resume_skills = set(skill.lower() for skill in extract_skills(resume_text))
    jd_skills = set(skill.lower() for skill in extract_skills(job_description))

    matched = resume_skills.intersection(jd_skills)
    missing = jd_skills - resume_skills

    if len(jd_skills) == 0:
        score = 0
    else:
        score = round((len(matched) / len(jd_skills)) * 100)

    return {
        "ats_score": score,
        "matched_skills": sorted(list(matched)),
        "missing_skills": sorted(list(missing))
    }