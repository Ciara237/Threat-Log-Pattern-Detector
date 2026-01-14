# detection/ip_flagger.py
import json
from detection.regex_rules import FAILED_LOGIN_REGEX

def flag_ips(log_file, ips):
    flagged = []
    for ip in ips:
        flagged.append({
            "ip": ip,
            "rule": "Repeated failed login attempts"
        })

    with open("output/flagged_ips.json", "w") as f:
        json.dump(flagged, f, indent=2)
    return flagged