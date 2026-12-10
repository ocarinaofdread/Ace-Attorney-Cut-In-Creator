import type sGIF from './node_modules/@types/gif.js';

declare global {
    interface Window {
        StyleListener: IStyleListener;
        RenderListener: IRenderListener;
        GIF: sGIF;
        gameInstance: IUnityInstance;
    }

    interface IStyleListener {
        /**
         * Updates both dropdowns with the options given.
         * 
         * @param options all cut-in options for both dropdowns
         */
        updateDropdowns: (options: Array<string>) => void;
        /**
         * Changes the page layout between editor, preview, 
         * and render.
         * 
         * @param type the new layout
         */
        changeLayout: (type: string) => void;
        /**
         * Updates the renderer log's inner HTML with updateText.
         * 
         * @param updateText the new HTML to insert into the log
         */
        rendererUpdate: (updateText: string) => void;
        /**
         * Returns the ID of the current style as a string.
         * 
         * @returns the current style's ID
         */
        getCurrentStyleId: () => string;
    }

    interface IRenderListener {
        _debugAppendImage: (blobUrl: string) => void;
        /**
         * Changes the current file format.
         * 
         * @param format the new format to change to
         */
        changeFormat: (format: string) => void;
        /**
         * Begins rendering a new animation.
         * 
         * @param fps the fps of this animation
         * @param totalFrames the total frames in this animation
         * @param width the width of this animation
         * @param height the height of this animation
         * @param quality the quality of this animation
         * @param fileName the filename of this animation
         */
        beginRendering: (fps: number, totalFrames: number,
                         width: number, height: number, quality: number,
                         fileName: string) => void;
        /**
         * Adds a new frame to the animation. If a WEBP, adds it to the list
         * of frames to be compiled into a final .webp. If a GIF, adds it to the
         * current gif file.
         * 
         * @param bytes the raw byte array of image data
         */
        addFrame: (bytes: Uint8Array) => void;
        /**
         * Begins encoding the animation. If a WEBP, converts it into a
         * raw video, writes that to a .rgba file, and converts that .rgba
         * file into a .webp. If a GIF, simply renders the .gif through
         * gif.js.
         */
        beginEncoding: () => void;
        /**
         * Flips an image upside down.
         * 
         * @param bytes the raw byte array of image data
         * @param width the width of the image
         * @param height the height of the image
         * @returns an array of byte data representing the flipped image
         */
        flipVertical: (bytes: Uint8Array, width: number, height: number) => Uint8ClampedArray;
        /**
         * Replaces all pixels of the color #FF00FF with transparency.
         * Used for GIFs.
         * 
         * @param bytes the raw byte array of image data
         * @returns an array of byte data representing the now-transparent image
         */
        applyTransparencyKey: (bytes: Uint8ClampedArray) => Uint8ClampedArray;
    }

    interface IUnityInstance {
        SendMessage: (
            gameObjectName: string,
            methodName: string,
            value?: string | number
        ) => void;
        SetFullscreen: (fullscreen: 0 | 1) => void;
        Quit: () => Promise<void>;
        Module: Record<string, any>; 
    }
}