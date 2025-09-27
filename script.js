(function youtubeMassUnsubscribe() {
    const channels = Array.from(document.getElementsByTagName('ytd-channel-renderer'));
    let count = 0;
    const delay = 2000; // delay between unsubscriptions (milliseconds)

    async function unsubscribeChannel(channel) {
        const btn = channel.querySelector("[aria-label^='Unsubscribe from']");
        if (btn) {
            btn.click();
            await new Promise(resolve => setTimeout(resolve, 500));
            const confirmDialog = document.getElementsByTagName('yt-confirm-dialog-renderer')[0];
            if (confirmDialog) {
                const confirmBtn = confirmDialog.querySelector("[aria-label^='Unsubscribe']");
                if (confirmBtn) {
                    confirmBtn.click();
                    count++;
                    console.log(`Unsubscribed ${count}/${channels.length}`);
                }
            }
        }
    }

    (async function() {
        for (const channel of channels) {
            await unsubscribeChannel(channel);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        console.log('Done!');
    })();
})();
