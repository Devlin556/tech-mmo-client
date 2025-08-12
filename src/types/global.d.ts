export {}
declare global {
  interface Window {
    proto: any
    __ws: WebSocket | null
  }
}


