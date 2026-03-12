

export class DeviceUtility {

    // 剪切板写入，复制功能
    public static async ClipboardWrite(text: string) {
        await navigator.clipboard.writeText(text);
        console.log("clipboard write success.");
    }

    // 剪切板读取，粘贴功能
    public static async ClipboardRead(): Promise<string> {
        let text = await navigator.clipboard.readText();
        console.log("clipboard read success.", text);
        return text;
    }

    // 复制到剪切板，目前web可用
    public static CopyToClipboard(str: string) {
        let save = function(ev: ClipboardEvent) {
            ev.clipboardData.setData('text/plain', str);
            ev.preventDefault();
        }
        document.addEventListener('copy', save);
        document.execCommand('copy');
        document.removeEventListener('copy', save);
    }

}