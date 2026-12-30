#!/bin/bash

if type update-alternatives 2>/dev/null >&1; then
    if [ -L '/usr/bin/purrodoro' -a -e '/usr/bin/purrodoro' -a "$(readlink '/usr/bin/purrodoro')" != '/etc/alternatives/purrodoro' ]; then
        rm -f '/usr/bin/purrodoro'
    fi
    update-alternatives --install '/usr/bin/purrodoro' 'purrodoro' '/opt/Purrodoro/purrodoro' 100 || ln -sf '/opt/Purrodoro/purrodoro' '/usr/bin/purrodoro'
else
    ln -sf '/opt/Purrodoro/purrodoro' '/usr/bin/purrodoro'
fi

if ! { [[ -L /proc/self/ns/user ]] && unshare --user true; } || [ "$(cat /proc/sys/kernel/apparmor_restrict_unprivileged_userns 2>/dev/null)" = "1" ]; then
    chmod 4755 '/opt/Purrodoro/chrome-sandbox' || true
else
    chmod 0755 '/opt/Purrodoro/chrome-sandbox' || true
fi

if hash update-mime-database 2>/dev/null; then
    update-mime-database /usr/share/mime || true
fi

if hash update-desktop-database 2>/dev/null; then
    update-desktop-database /usr/share/applications || true
fi
