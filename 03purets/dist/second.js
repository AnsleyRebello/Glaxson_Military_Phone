// Interface is basically a Protocol
// It never involves the Definition 
class Instagram {
    // invoked when creating object
    constructor(cameraMode, filter, burst) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    // Additional method specific to Instagram
    sharePhoto() {
        console.log("Sharing photo on Instagram!");
    }
}
class WhatsApp {
    // invoked when creating object
    constructor(cameraMode, filter, burst) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    // Additional method specific to WhatsApp
    sendPhoto() {
        console.log("Sending photo via WhatsApp!");
    }
}
class Facebook {
    constructor(cameraMode, filter, burst) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    PostPhoto() {
        console.log("Posting a photo for the likes ");
    }
}
// Creating instances
const instaPhoto = new Instagram("portrait", "vintage", 3);
const whatsappPhoto = new WhatsApp("auto", "none", 1);
const FacebookPhoto = new Facebook("eclipse", "none", 3);
// Make available globally for testing
Object.assign(window, { Instagram, WhatsApp, instaPhoto, whatsappPhoto });
export {};
// the TypeScript Watcher (tsc -w) acts like Nodemon
