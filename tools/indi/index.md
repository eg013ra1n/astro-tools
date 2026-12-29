---
name: "INDI"
summary: "Driver library and server for astronomy equipment."
category: capture
group: drivers
platforms: [linux, macos]
pricing: free
open_source: true
license: "LGPL-2.1"
status: active
links:
  website: https://indilib.org
  download: https://indilib.org/download.html
  docs: https://docs.indilib.org/
  source: https://github.com/indilib/indi
  forum: https://indilib.org/forum.html
repo: github:indilib/indi
videos:
  - title: "INDI and its web manager on a Raspberry Pi 4"
    url: https://www.youtube.com/watch?v=c8iNyQv00x8
    by: "Russell Valentine"
    minutes: 15
    year: 2020
  - title: "Three ways to use KStars, Ekos and INDI from afar"
    url: https://www.youtube.com/watch?v=VjhPxPuQsDc
    by: "Christopher Kovacs"
    minutes: 23
    year: 2021
alternatives: [ascom]
works_with: [ekos, kstars, phd2]
verified: 2026-12-29
---

INDI runs drivers for mounts, cameras, focusers and domes on a server. Your capture program connects to it over the network, so a small computer at the telescope can do the work while you sit indoors.

## Install

If you use KStars, you may need nothing else: its Linux Flatpak and its macOS version bring INDI along.

- **Ubuntu 22.04 and later:** add the INDI repository with `sudo apt-add-repository ppa:mutlaqja/ppa` and update the package list. Then install `indi-full` on Ubuntu 22.04 to 24.04, or `indi-3rdparty-drivers` on 26.04.
- **Raspberry Pi OS and Debian Trixie, 64-bit:** use the [Astroberry packages](https://indilib.org/download/raspberry-pi.html).
- **Fedora, Arch, openSUSE, Gentoo:** see the [download page](https://indilib.org/download.html).
- **macOS:** use the INDI inside KStars, or build it from source.
- **Windows:** INDI does not run on Windows itself, only [inside WSL 2](https://indilib.org/tutorials/indi-on-windows.html) on Windows 11 with an x64 processor.

The third-party drivers cover many cameras, among them those of the well-known astronomy brands. The basic package `indi-bin` leaves them out.

## Start here

1. Try it without equipment: `indiserver indi_simulator_ccd indi_simulator_telescope` starts a simulated camera and mount.
2. Connect a client, for example [Ekos](/ekos/). On the same computer Ekos starts the server for you, with its Simulators profile.
3. From another computer, connect to the address of the server and port 7624.
4. On a computer at the telescope, install the [INDI Web Manager](https://indilib.org/tutorials/indi-web-manager.html). You then start and stop drivers from a browser, on port 8624.

## Common problems

### No permission to open the serial port

On Ubuntu, add yourself to the group that may use the port: `sudo adduser $USER dialout`. Then restart the computer.

### The camera does not connect

Connect and power it before you start the server. Small computers such as the Raspberry Pi often give too little power over USB, so try a powered hub. A USB 2 port can also help.

### Another computer cannot reach the server

Check that the drivers run on the computer at the telescope and that its firewall lets port 7624 through.

### Ubuntu says a package tries to overwrite another

The [Ubuntu page](https://indilib.org/download/ubuntu.html) gives a command that forces the installation. Use it only for this error.

### Do I start the server as root?

No. The developers warn against it: it is unsafe and can cause strange errors.

The [FAQ](https://indilib.org/support/faq.html) has more answers.
