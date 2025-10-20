// Interface is basically a Protocol
// It never involves the Definition 

interface TakePhoto {
    cameraMode: string
    filter: string
    burst: number
}

class Instagram implements TakePhoto {
    cameraMode: string
    filter: string
    burst: number
    
    // invoked when creating object
    constructor(cameraMode: string, filter: string, burst: number) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    
    // Additional method specific to Instagram
    sharePhoto(): void {
        console.log("Sharing photo on Instagram!");
    }
}

class WhatsApp implements TakePhoto {
    cameraMode: string
    filter: string
    burst: number
    
    // invoked when creating object
    constructor(cameraMode: string, filter: string, burst: number) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    
    // Additional method specific to WhatsApp
    sendPhoto(): void {
        console.log("Sending photo via WhatsApp!");
    }
}

class Facebook implements TakePhoto {
    cameraMode: string
    filter: string
    burst: number
    constructor(cameraMode: string,filter: string, burst: number)
    {
        this.cameraMode = cameraMode
        this.filter = filter
        this.burst = burst
    }

    PostPhoto(): void {
        console.log("Posting a photo for the likes ");
    }
}

// Creating instances
const instaPhoto = new Instagram("portrait", "vintage", 3);
const whatsappPhoto = new WhatsApp("auto", "none", 1);
const FacebookPhoto = new Facebook("eclipse", "none", 3);

// Make available globally for testing
Object.assign(window, { Instagram, WhatsApp, instaPhoto, whatsappPhoto });


// the TypeScript Watcher (tsc -w) acts like Nodemon