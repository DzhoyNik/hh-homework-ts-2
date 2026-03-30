import DomShot from "./DomShot"

const element = document.createElement('div')

const run = async (): Promise<void> => {
    const image = await DomShot.capture(element, {
        scale: 2,
        format: 'png',
        backgroundColor: '#fff',
        useCORS: true,
        offset: {
            x: 10,
            y: 20
        }
    })

    console.log(image);

    await DomShot.download(element, "screenshot", {
        format: 'jpeg',
        quality: 0.5
    })

    const formats = DomShot.getSupportedFormates()
    
    console.log(formats);
    console.log(DomShot.version)
}

run()