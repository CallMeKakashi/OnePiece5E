from sync_quartz_content import sanitize_for_publish

out = sanitize_for_publish(
    "a %%secret%%hidden%%/secret%% b\n## Prep (before play)\nplan\n## Island\nplan2\n## Open threads\nkeep\n"
)
assert "hidden" not in out and "plan" not in out and "keep" in out
assert "plan" not in sanitize_for_publish("x\n## Prep (before play)\nplan\n")
print("ok")
