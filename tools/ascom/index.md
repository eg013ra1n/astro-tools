---
name: "ASCOM Platform"
summary: "Common driver platform for equipment on Windows."
category: capture
group: drivers
platforms: [windows]
pricing: free
open_source: true
license: "CC-BY-SA-3.0"
status: active
links:
  website: https://ascom-standards.org
  download: https://ascom-standards.org/Downloads/Index.htm
  docs: https://ascom-standards.org/Documentation/Index.htm
  source: https://github.com/ASCOMInitiative/ASCOMPlatform
repo: github:ASCOMInitiative/ASCOMPlatform
videos:
  - title: "Setting up and using ASCOM, for beginners"
    url: https://www.youtube.com/watch?v=2HCdHKD3V-k
    by: "Hogarth's Astrophotography"
    minutes: 18
    year: 2020
  - title: "Practice with a capture program and the ASCOM simulators"
    url: https://www.youtube.com/watch?v=7xwcU4jr524
    by: "Hogarth's Astrophotography"
    minutes: 19
    year: 2021
  - title: "ASCOM, not just for PCs any more"
    url: https://www.youtube.com/watch?v=wMsuylC-Jcc
    by: "ASCOM Initiative"
    minutes: 8
    year: 2022
alternatives: [indi]
works_with: [nina, phd2]
modules:
  - name: "ASCOM Remote"
    about: "Shares Windows drivers over the network as Alpaca"
    kind: add-on
    url: https://github.com/ASCOMInitiative/ASCOMRemote
  - name: "Conform Universal"
    about: "Checks that a driver follows the standard"
    kind: add-on
    url: https://github.com/ASCOMInitiative/ConformU
verified: 2026-12-29
---

ASCOM lets any capture program talk to any mount, focuser, dome or camera that has an ASCOM driver. Most Windows astronomy software needs it, so install the Platform first and your device drivers after it.

ASCOM Alpaca is the newer version of the same idea. It works over the network and does not need Windows.

## Install

The Platform needs Windows 10 build 1809 or later, .NET Framework 4.8 and .NET 3.5. Windows 10 and 11 add .NET 3.5 by themselves.

1. Run the installer from the [download page](https://ascom-standards.org/Downloads/Index.htm). It also updates an older Platform.
2. Install the driver of each device. Most come from the maker of the device, because ASCOM no longer hosts drivers. Do not rename the file you downloaded: a renamed driver may refuse to install.

Windows 7, 8 and 8.1 need the older Platform 6.6 Service Pack 2.

## Start here

1. Open ASCOM Diagnostics from the Start menu and press Run Diagnostics. It checks the installation and writes a log.
2. In your capture program, choose to connect a device. The ASCOM Chooser opens.
3. Pick the driver from the list, open Properties to set the port and other details, and press OK.
4. No equipment at hand? Pick a simulator in the Chooser. You can learn a whole capture program this way.

## Common problems

### A driver is missing in a 64-bit program

A 32-bit driver of the DLL type cannot load into a 64-bit program. Ask the maker for a newer driver, use the 32-bit version of your program, or connect through JustAHub, which comes with Platform 7 and makes such drivers usable.

### Is it the program or the equipment?

Connect the simulator instead of your device and repeat what failed. If it works now, look at the device, its cable or its driver, not at the program.

### An Alpaca device does not appear in the Chooser

Open the Alpaca menu of the Chooser and click Enable Discovery. You do this once for each type of device.

### ASCOM Remote answers only on its own computer

ASCOM Remote shares Windows drivers with other computers, but at first it listens only to its own. Open its setup and choose the network address of the PC.

### "Timed out waiting for TraceLogger mutex"

This is a bug of Platform 7.1 Update 2. Install 7.1 Update 3 or later.

### Somebody asks for your log

Look in the ASCOM folder inside your Documents. The logs are sorted by date.

The [FAQ](https://ascom-standards.org/FAQs/Index.htm) explains 32-bit and 64-bit drivers in more detail.
