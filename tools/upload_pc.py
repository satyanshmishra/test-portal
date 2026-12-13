"""
Upload the Physics and Chemistry topic-wise tests and full-syllabus tests
to test.satyansh.blog.

Run it from inside the "Physics and Chemistry PYQs" folder:
    python upload_pc.py            (shows what will be uploaded, uploads nothing)
    python upload_pc.py --upload   (uploads; asks for your teacher email + password)

What it does
  Topic Wise Tests\\<Subject>\\Level 1..3\\JSON\\*.json
        -> folder "Topic-wise", sub-folder = chapter group, name "<Chapter group> | Test 1/2/3"
  Full Syllabus Tests\\<Subject>\\Level 1..4\\JSON\\*.json
        -> folder "Full Syllabus", sub-folder "Tests 01-25" etc., name "Tests 01-25 | Full Syllabus Test 07"
  (Most Repeated Questions are not uploaded here: they live in the PYQ bank, folder
   IIT JEE PYQs Practice -> JEE Main -> Most Repeated, like Maths.)
Every paper gets its subject (Physics or Chemistry), so it shows inside that subject's folder.
No level is written in a name. uploaded_log_pc.json remembers what went up; a re-run skips those.
Needs only Python 3 (no pip installs). Uses the same login code as upload_target_jee.py.
"""
import glob, json, os, re, sys, time
HERE = os.getcwd()
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import upload_target_jee as U
U.LOG = os.path.join(HERE, "uploaded_log_pc.json")
U.CFG = os.path.join(HERE, "upload_config.json")

def plan():
    items = []
    for subj in ("Physics", "Chemistry"):
        for lvl in (1, 2, 3):
            for f in sorted(glob.glob(os.path.join(HERE, "Topic Wise Tests", subj, f"Level {lvl}", "JSON", "*.json"))):
                ch = U.nice_chapter(os.path.splitext(os.path.basename(f))[0])
                items.append((f, "topic", f"{ch} | Test {lvl}", subj))
        for lvl in (1, 2, 3, 4):
            for f in sorted(glob.glob(os.path.join(HERE, "Full Syllabus Tests", subj, f"Level {lvl}", "JSON", "*.json"))):
                n = int(re.search(r"(\d+)\.json$", f).group(1)); a = (n - 1) // 25 * 25 + 1
                items.append((f, "full", f"Tests {a:02d}-{a + 24:02d} | Full Syllabus Test {n:02d}", subj))
    return items

def main():
    items = plan()
    if not items:
        print("No JSON files found. Run this from inside the 'Physics and Chemistry PYQs' folder."); return
    for cat in ("topic", "full"):
        names = [f"[{s}] {n}" for _, c, n, s in items if c == cat]
        print(f"\n[{cat}] {len(names)} papers"); [print("   ", n) for n in names[:8]]; len(names) > 8 and print("    ...")
    if "--upload" not in sys.argv:
        print("\nNothing uploaded. Check the names above, then run:  python upload_pc.py --upload"); return
    be = U.Backend()
    log = json.load(open(U.LOG)) if os.path.exists(U.LOG) else {}
    ok = fail = skip = 0
    for f, cat, name, subj in items:
        key = os.path.relpath(f, HERE)
        if key in log: skip += 1; continue
        p = json.load(open(f, encoding="utf-8"))
        st = p.setdefault("settings", {})
        st.update(paperName=name, category=cat, subject=subj)
        st.setdefault("exam", "JEE (Main)")
        try:
            r = be.save(p)
            if r.get("ok"):
                log[key] = {"name": name, "id": r.get("id"), "at": time.strftime("%Y-%m-%d %H:%M")}
                json.dump(log, open(U.LOG, "w"), indent=1); ok += 1; print("  ok  ", name)
            else: fail += 1; print("  FAIL", name, "-", r.get("error"))
        except Exception as e:
            fail += 1; print("  FAIL", name, "-", e)
    print(f"\nUploaded {ok}, skipped {skip} (already up), failed {fail}. Re-run to retry failures.")

if __name__ == "__main__":
    main()
