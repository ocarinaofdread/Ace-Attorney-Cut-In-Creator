export declare class Style {
    styleId: string;
    container: HTMLElement;
    editorInfo: HTMLElement[];
    previewInfo: HTMLElement[];
    renderInfo: HTMLElement[];
    formatRadio: HTMLDivElement;
    sizeRadio: HTMLDivElement;
    fpsRadio: HTMLDivElement;
    previewButton: HTMLButtonElement;
    renderButton: HTMLButtonElement;
    spoilerToggle: HTMLInputElement;
    leftDropdown: HTMLSelectElement;
    rightDropdown: HTMLSelectElement;
    leftImageLoader: HTMLInputElement;
    rightImageLoader: HTMLInputElement;
    templateDownloadButton: HTMLButtonElement;
    exitButton: HTMLButtonElement;
    logCode: HTMLElement;
    constructor(id: string, sizes: string[], fps: string[]);
    /**
     * Loads this style by appending all of its editor elements
     * to its settings container and appending the settings container to
     * the page. Then, sends a message to the Unity instance telling it to
     * switch styles.
     */
    load(): void;
    /**
     * Unloads this style by removing all of its elements from the
     * settings container and removing the settings container
     * from the page.
     */
    unload(): void;
    /**
     * Changes the layout between editor, preview, and render.
     * Removes any children from the settings container before appending
     * the requested style's children.
     *
     * If "preview" or "render", disables the style dropdown to prevent
     * style switching during file encoding.
     *
     * @param type the type to switch it to
     */
    changeLayout(type: string): void;
    /**
     * Appends a <br> element to the editor container.
     */
    createBreak(): void;
    /**
     * Creates a new button element.
     *
     * @param id the id of this new button
     * @param text the text inside the button
     * @returns the button element
     */
    createButton(id: string, text: string): HTMLButtonElement;
    /**
     * Creates a new dropdown (select) element with the
     * default options 1, 2, and 3.
     *
     * @param id the id of this new dropdown
     * @returns the new dropdown element
     */
    createDropdown(id: string): HTMLSelectElement;
    /**
     * Creates a new toggle (checkbox) element.
     *
     * @param id the id of this new toggle
     * @param text the text inside the toggle
     * @param checked whether this toggle is checked by default
     * @returns the new toggle element
     */
    createToggle(id: string, text: string, checked: boolean): HTMLInputElement;
    /**
     * Creates a new upload (file) element.
     *
     * @param id the id of this new upload
     * @param text the text inside the upload
     * @param filetype the file type of the upload
     * @returns the new upload element
     */
    createUpload(id: string, text: string, filetype: string): HTMLInputElement;
    /**
     * Creates a new radio element with options.
     *
     * @param id the id of this new radio
     * @param options the options for the radio
     * @returns the new radio element
     */
    createRadio(id: string, options: string[]): HTMLDivElement;
    /**
     * Updates the dropdown (select) at id with
     * options.
     *
     * @param id the id of the existing dropdown
     * @param options the new options for this dropdown
     */
    updateDropdown(id: string, options: string[]): void;
    /**
     * Adds a Unity function to a button element. Also includes an extra
     * function as follows:
     *
     * 1 = Change layout to Preview
     * 2 = Change layout to Render
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     * @param extraFunction an extra function identifier
     */
    addUnityFunction(element: HTMLButtonElement, eventType: string, gameObject: string, method: string, extraFunction: number): void;
    /**
     * Adds a Unity function with a single parameter to a button element. Also includes
     * an extra function as follows:
     *
     * 1 = Change layout to Editor
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     * @param parameter the argument to the method
     * @param extraFunction an extra function identifier
     */
    addUnityFunctionWithParameter(element: HTMLButtonElement, eventType: string, gameObject: string, method: string, parameter: number, extraFunction: number): void;
    /**
     * Adds download functionality to a button element.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param href the link/hypertext reference to the file to download
     * @param filename the name to assign to the downloaded file
     */
    addDownloadFunction(element: HTMLButtonElement, eventType: string, href: string, filename: string): void;
    /**
     * Adds a Unity function to a checkbox element, changing based on
     * whether the checkbox is checked.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByCheckboxValue(element: HTMLInputElement, eventType: string, gameObject: string, method: string): void;
    /**
     * Adds a Unity function to a checkbox element, sending a string code as a
     * parameter based on whether the checkbox is checked and the eventIndex passed.
     * Ex. 0:1 <- eventIndex = 0, element is checked
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     * @param eventIndex
     */
    addUnityFunctionByCheckboxCode(element: HTMLInputElement, eventType: string, gameObject: string, method: string, eventIndex: number): void;
    /**
     * Adds a Unity function to a dropdown element, changing based on
     * which element is selected.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByDropdownValue(element: HTMLSelectElement, eventType: string, gameObject: string, method: string): void;
    /**
     * Adds a Unity function to each radio element in a div of radios,
     * changing based on which radio is selected.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByRadioValue(element: HTMLDivElement, eventType: string, gameObject: string, method: string): void;
    /**
     * Adds a format function to each radio element in a div of radios,
     * changing the animation format based on which radio is selected.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addFormatFunctionByRadioValue(element: HTMLDivElement, eventType: string): void;
    /**
     * Adds a Unity function to a file input element, sending a base64 string
     * of raw image data as an argument to an element.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByFileInput(element: HTMLInputElement, eventType: string, gameObject: string, method: string): void;
    /**
     * Adds a "clear" function to a file input element, clearing any
     * attached files.
     *
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUploadClearFunction(element: HTMLInputElement, eventType: string): void;
}
//# sourceMappingURL=style.d.ts.map