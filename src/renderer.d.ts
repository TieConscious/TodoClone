export {}

declare global {
    interface Window {
        todo: {
            ping: () => Promise<string>
        }
    }
}
