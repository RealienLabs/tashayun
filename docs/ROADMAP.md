# Tashayun roadmap

Tashayun ("cloud station") is an open-source tool that syncs, mirrors and backs up
files and folders across local disks, SSH servers and AWS S3, through a simple
graphical interface instead of terminal commands. It is in early development.

Today: the command line has `plan` (previews a folder mirror without changing
anything) and `pipeline` (validates a pipeline file and prints its steps). A first
desktop window can preview a mirror and check a pipeline file.

## Part 1 - Desktop GUI for Ubuntu
- One-click install (.deb and AppImage from GitHub Releases).
- Mirror a local folder to a server over SSH, then upload that mirror to AWS S3,
  as an ordered sequence of steps.
- Preview before anything runs, with a clear confirmation before deleting files.
- Saved jobs, progress view and logs.

## Part 2 - Disk backup and cloning
- Disk-to-disk cloning (SSD to SSD or USB) using ddrescue, with safety checks
  that refuse to clone a mounted or running system disk.
- USB stick with the installer for quick offline installs.
- Chain disk, SSH and S3 steps in one pipeline.

## Part 3 - Android app
- Back up phone folders to your own computer over SSH, or to S3, from any network.
- Saved jobs, background uploads and skipping files already backed up.
- Distributed as open source (GitHub Releases, F-Droid later).

## Principles
- Open source (MIT). Uses your own SSH keys and AWS profile; does not store passwords.
- Safety first: preview, then confirm, for anything that deletes or overwrites data.
