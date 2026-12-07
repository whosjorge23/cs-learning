# Project workflow

## Commit messages

When the user asks to commit or push changes in this project, inspect the full Git scope before writing the commit message: staged changes, unstaged changes, untracked files, and any commits on the current branch that have not reached the corresponding `origin` branch. Build the message from the actual changes in that scope, including work from other conversations, rather than describing only the latest request.

Use a concise subject that names the combined purpose. If the scope covers distinct areas, add a short commit body listing each area. Do not claim already committed or pushed work is part of a new commit; if earlier work is already in local commits, report that and describe the pending commit accurately unless the user asks to combine or rewrite commits.
