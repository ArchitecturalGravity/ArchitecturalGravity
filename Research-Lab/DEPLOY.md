# Publish the Research Lab

## One-time setup

1. Review this branch and merge to main when ready.
2. Create a public Static HTML Space at https://huggingface.co/new-space, owner ArchitecturalGravity, name Research-Lab. If that Space already exists, review its contents before uploading; this procedure updates same-named files.
3. With the current Hugging Face CLI installed locally, authenticate as the intended owner using `hf auth login` (do not commit or share the token). Use a fine-grained write token scoped to this Space.
4. From the root of the GitHub checkout, validate the published data and upload:

```sh
python Research-Lab/tests/validate.py
hf upload ArchitecturalGravity/Research-Lab Research-Lab . --repo-type space --exclude "tests/*" --commit-message "Publish Research Lab"
```

The Space uses the YAML metadata in README.md and the root index.html. No GPU, provider, or model key is needed.

## Optional GitHub synchronization

The repository includes a manually triggered deployment workflow. Create the Space first and add a repository Actions secret named HF_TOKEN with write access limited to the destination Space. After the workflow is on main, use Actions → Publish Research Lab → Run workflow (main). It validates data and uploads only Research-Lab, excluding tests. No automatic push deployment and no remote file deletions are configured.

## Verification

- Verify the public Space opens and the iframe works on mobile and desktop.
- Change all three study selectors and compare counts with the pinned sources. Copy a prompt and compare the exact fences against its appendix.
- Switch ARB treatments and verify the displayed originals; check editing and reload.
- Switch AgMark metrics and verify the same table values are retained.
- Confirm no model calls, provider secrets, or third-party trajectory data are included.

## Maintenance

The original GitHub repository is authoritative. This lab is a frozen evidence projection, not an automatically refreshed index. Update the evidence JSON and its pinned source URLs/blob IDs, verify denominators and exact stimulus reconstruction against the original papers, update copied sources where appropriate, and review rights before publishing a new snapshot. Source links in the application are intentionally pinned. Keep observed aggregate measurements distinct from the illustrative model. Review the upstream licensing map before adding new datasets or raw outputs.
