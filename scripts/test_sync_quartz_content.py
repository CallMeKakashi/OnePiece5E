from sync_quartz_content import link_folder_pages, sanitize_for_publish

out = sanitize_for_publish(
    "a %%secret%%hidden%%/secret%% b\n## Prep (before play)\nplan\n## Island\nplan2\n## Open threads\nkeep\n"
)
assert "hidden" not in out and "[REDACTED]" in out and "plan" not in out and "keep" in out
assert "plan" not in sanitize_for_publish("x\n## Prep (before play)\nplan\n")
slugs = {"blackhand": "World/Blackhand/index"}
assert link_folder_pages("[[Blackhand]]", slugs) == "[[World/Blackhand/index|Blackhand]]"
assert link_folder_pages("[[Blackhand|them]]", slugs) == "[[World/Blackhand/index|them]]"
assert link_folder_pages(r"[[Blackhand\|them]]", slugs) == r"[[World/Blackhand/index\|them]]"
assert link_folder_pages("[[Alice]]", slugs) == "[[Alice]]"
assert link_folder_pages("[[a/b/b]]", {"a/b/b": "a/b/index"}) == "[[a/b/index|b]]"
assert sanitize_for_publish("[[Episode 3 - X]] [[Episode 3 - X\\|Ep 3]] [[Session 3]]") == "Episode 3 - X Ep 3 [[Session 3]]"
print("ok")
