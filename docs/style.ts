export class Style {
    styleId: string = "";
    container: HTMLElement = document.createElement('settings');
    editorInfo: HTMLElement[] = [];
    previewInfo: HTMLElement[] = [];
    renderInfo: HTMLElement[] = [];

    // editor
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

    // preview
    exitButton: HTMLButtonElement;

    // render
    logCode: HTMLElement;

    constructor(id: string, sizes: string[], fps: string[]){
        this.styleId = id;

        //#region [ EDITOR ]
            // Size Radio
            this.formatRadio = this.createRadio('format', ['webp', 'gif']);
            this.editorInfo.push(this.formatRadio);            

            // Size Radio
            this.sizeRadio = this.createRadio('size', sizes);
            this.editorInfo.push(this.sizeRadio);

            // FPS Radio
            this.fpsRadio = this.createRadio('fps', fps);
            this.editorInfo.push(this.fpsRadio);

            // Preview Button
            this.previewButton = this.createButton('preview', 'Preview');
            this.editorInfo.push(this.previewButton);

            // Render Button
            this.renderButton = this.createButton('render', 'Render');
            this.editorInfo.push(this.renderButton);
            this.createBreak(); this.createBreak();

            // Spoiler Sprites Toggle
            this.spoilerToggle = this.createToggle('spoiler', 'Spoiler Sprites', false);
            this.editorInfo.push(this.spoilerToggle);
            this.createBreak();

            // Left Dropdown
            this.leftDropdown = this.createDropdown('leftDropdown');
            this.editorInfo.push(this.leftDropdown);

            // Right Dropdown
            this.rightDropdown = this.createDropdown('rightDropdown');
            this.editorInfo.push(this.rightDropdown);
            this.createBreak();

            // Left Image Loader
            this.leftImageLoader = this.createUpload('leftUpload', 'Upload Cut-In', ".png");
            this.editorInfo.push(this.leftImageLoader);

            // Right Image Loader
            this.rightImageLoader = this.createUpload('rightUpload', 'Upload Cut-In', ".png");
            this.editorInfo.push(this.rightImageLoader);
            this.createBreak();

            // Template Download Button
            this.templateDownloadButton = this.createButton('tempDL', 'Cut-In Template (.psd)');
            this.editorInfo.push(this.templateDownloadButton);
            this.createBreak();
        //#endregion

        //#region [ PREVIEW ]
            // Exit Button
            this.exitButton = this.createButton('exit', 'Exit');
            this.previewInfo.push(this.exitButton);
        //#endregion

        //#region [ RENDER ]
            // Log Code
            this.logCode = document.createElement('code');
            this.logCode.id = 'log';
            this.renderInfo.push(this.logCode);
        //#endregion
    }

    /**
     * Loads this style by appending all of its editor elements
     * to its settings container and appending the settings container to
     * the page. Then, sends a message to the Unity instance telling it to 
     * switch styles.
     */
    load(){ 
        this.editorInfo.forEach(element => {
            this.container.appendChild(element);
        });

        if (document.querySelector('settings-container')) {
            (document.querySelector('settings-container') as HTMLElement).append(this.container);
        }

        window.gameInstance.SendMessage('JS-Loader', 'SwitchStyle', this.styleId);
    }

    /**
     * Unloads this style by removing all of its elements from the
     * settings container and removing the settings container
     * from the page.
     */
    unload(){ 
        this.container.replaceChildren();
        this.container.remove();
    }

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
    changeLayout(type: string){
        this.container.replaceChildren();

        switch(type){
            case "editor":
                (document.querySelector("#style") as HTMLSelectElement).disabled = false;
                this.editorInfo.forEach(element => {
                    this.container.appendChild(element);
                });
                break;
            case "preview":
                (document.querySelector("#style") as HTMLSelectElement).disabled = true;
                this.previewInfo.forEach(element => {
                    this.container.appendChild(element);
                });
                break;
            case "render":
                (document.querySelector("#style") as HTMLSelectElement).disabled = true;
                this.renderInfo.forEach(element => {
                    this.container.appendChild(element);
                });
                break;
        }
    }

    //#region Element Creators
        /**
         * Appends a <br> element to the editor container.
         */
        createBreak(): void {
            this.editorInfo.push(document.createElement('br'));
        }

        /**
         * Creates a new button element.
         * 
         * @param id the id of this new button
         * @param text the text inside the button
         * @returns the button element
         */
        createButton(id: string, text: string): HTMLButtonElement {
            var button = document.createElement('button');
            button.id = id;
            button.textContent = text;

            return button;
        }

        /**
         * Creates a new dropdown (select) element with the
         * default options 1, 2, and 3.
         * 
         * @param id the id of this new dropdown
         * @returns the new dropdown element
         */
        createDropdown(id: string): HTMLSelectElement{
            var dropdown = document.createElement('select');
            dropdown.id = id;

            var options = [
                { value: '1', text: '1'},
                { value: '2', text: '2'},
                { value: '3', text: '3'}
            ]

            options.forEach(option => {
                const optionElement = document.createElement('option');
                optionElement.value = option.value;
                optionElement.text = option.text;
                
                dropdown.appendChild(optionElement);
            })

            return dropdown;
        }

        /**
         * Creates a new toggle (checkbox) element.
         * 
         * @param id the id of this new toggle
         * @param text the text inside the toggle
         * @param checked whether this toggle is checked by default
         * @returns the new toggle element
         */
        createToggle(id: string, text: string, checked: boolean){
            var label = document.createElement('label');
            label.htmlFor = id;
            label.textContent = text;
            this.editorInfo.push(label);

            var toggle = document.createElement('input');
            toggle.type = 'checkbox';
            toggle.checked = checked;
            toggle.id = id;
            return toggle;
        }

        /**
         * Creates a new upload (file) element.
         * 
         * @param id the id of this new upload
         * @param text the text inside the upload
         * @param filetype the file type of the upload
         * @returns the new upload element
         */
        createUpload(id: string, text: string, filetype: string){
            var uploader = document.createElement('input');
            uploader.id = id;
            uploader.type = 'file';
            uploader.textContent = text;
            uploader.accept = filetype;
            uploader.multiple = false;

            return uploader;
        }

        /**
         * Creates a new radio element with options.
         * 
         * @param id the id of this new radio
         * @param options the options for the radio
         * @returns the new radio element
         */
        createRadio(id: string, options: string[]){
            const radioDiv = document.createElement('div');
            radioDiv.id = id;

            for (var i = 0; i < options.length; i++){
                console.log("options[" + i + "] = " + options[i]);
                var radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = id;
                radio.id = options[i];
                radio.value = options[i];
                if (i==0) radio.checked = true;
                radioDiv.appendChild(radio);

                var label = document.createElement('label');
                label.htmlFor = options[i];
                label.textContent = options[i];
                radioDiv.appendChild(label);
            }

            return radioDiv;
        }
    //#endregion

    //#region Element Updaters
        /**
         * Updates the dropdown (select) at id with
         * options.
         * 
         * @param id the id of the existing dropdown
         * @param options the new options for this dropdown
         */
        updateDropdown(id: string, options: string[]){
            var dropdown = document.querySelector(id);
            if (dropdown){
                dropdown.innerHTML = "";

                for (var i = 0; i < options.length; i++){
                    const optionElement = document.createElement('option');
                    optionElement.value = options[i];
                    optionElement.text = options[i];

                    dropdown.appendChild(optionElement);
                }
            }
            else{
                console.log("Dropdown with id " + id + " hasn't loaded yet.");
            }
        }

    //#endregion

    //#region Event Creators
    
        //#region Button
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
    addUnityFunction(element: HTMLButtonElement, eventType: string, gameObject: string, method: string, extraFunction: number){
        element.addEventListener(eventType, () => {
            console.log(method + " called with element " + element.type 
                        + " with id " + element.id);

            
            window.gameInstance.SendMessage(gameObject, method);

            switch(extraFunction){
                // Preview Button
                case 1:
                    this.changeLayout('preview');
                    break;

                // Render Button
                case 2:
                    this.changeLayout('render');
                    break;
            }
        });
    }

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
    addUnityFunctionWithParameter(element: HTMLButtonElement, eventType: string, gameObject: string, method: string, parameter: number, extraFunction: number){
        element.addEventListener(eventType, () => {
            console.log(method + " called with element " + element.type 
                        + " with id " + element.id);

            
            window.gameInstance.SendMessage(gameObject, method, parameter);

            switch(extraFunction){
                // Exit Button
                case 1:
                    
                    this.changeLayout('editor');
                    break;
            }
        });
    }

    /**
     * Adds download functionality to a button element.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param href the link/hypertext reference to the file to download
     * @param filename the name to assign to the downloaded file
     */
    addDownloadFunction(element: HTMLButtonElement, eventType: string, href: string, filename: string){
        element.addEventListener(eventType, () => {
            console.log(href + " downloaded with element " + element.type 
                        + " with id " + element.id);

            const link = document.createElement('a');
            link.href = href;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
    //#endregion

        //#region Toggle
    /**
     * Adds a Unity function to a checkbox element, changing based on 
     * whether the checkbox is checked.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByCheckboxValue(element: HTMLInputElement, eventType: string, gameObject: string, method: string){
        element.addEventListener(eventType, () => {
            var val = element.checked ? 1 : 0;

            console.log(method + " called with element " + element.type 
                        + " with id " + element.id + ". value: " + element.checked);

            
            window.gameInstance.SendMessage(gameObject, method, val);
        });
    }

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
    addUnityFunctionByCheckboxCode(element: HTMLInputElement, eventType: string, gameObject: string, method: string, eventIndex: number){
        const onEvent = () => {
            var val = element.checked ? 1 : 0;
            var code = eventIndex + ":" + val;

            console.log("event " + eventIndex + " called with element " + element.type 
                        + " with id " + element.id + ". value: " + element.checked);

            
            window.gameInstance.SendMessage(gameObject, method, code);
        }

        element.addEventListener(eventType, onEvent);
    }
    //#endregion
    
        //#region Dropdown
    /**
     * Adds a Unity function to a dropdown element, changing based on
     * which element is selected.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByDropdownValue(element: HTMLSelectElement, eventType: string, gameObject: string, method: string){
        element.addEventListener(eventType, () => {
            var val = element.value;

            console.log(method + " called with element " + element.type 
                        + " with id " + element.id + ". value: " + val);

            
            window.gameInstance.SendMessage(gameObject, method, val);
        });
    }
        //#endregion

        //#region Radio
    /**
     * Adds a Unity function to each radio element in a div of radios,
     * changing based on which radio is selected.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByRadioValue(element: HTMLDivElement, eventType: string, gameObject: string, method: string){
        const radios = [];
        for (var i = 0; i < element.childNodes.length; i++){
            if ((element.childNodes[i] as HTMLInputElement).type == 'radio'){
                radios.push(element.childNodes[i]);
            }
        }

        radios.forEach(radio => {
            radio.addEventListener(eventType, (event: Event) => {
                var eventTarget = (event.target as HTMLInputElement);
                var checked = eventTarget.checked;

                if (checked){
                    console.log(method + " called with element " + eventTarget.type 
                            + " with id " + eventTarget.id + ". checked: " + checked);

                    
                    window.gameInstance.SendMessage(gameObject, method, eventTarget.value);
                }
            });
        })
    }

    /**
     * Adds a format function to each radio element in a div of radios,
     * changing the animation format based on which radio is selected.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addFormatFunctionByRadioValue(element: HTMLDivElement, eventType: string){
        const radios = [];
        for (var i = 0; i < element.childNodes.length; i++){
            if ((element.childNodes[i] as HTMLInputElement).type == 'radio'){
                radios.push(element.childNodes[i]);
            }
        }

        radios.forEach(radio => {
            radio.addEventListener(eventType, (event: Event) => {
                var eventTarget = event.target as HTMLInputElement;
                var checked = eventTarget.checked;

                if (checked){
                    // console.log(method + " called with element " + event.target.type 
                    //         + " with id " + event.target.id + ". checked: " + checked);

                    
                    window.RenderListener.changeFormat(eventTarget.value);
                }
            });
        })
    }
        //#endregion

        //#region Upload
    /**
     * Adds a Unity function to a file input element, sending a base64 string
     * of raw image data as an argument to an element.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUnityFunctionByFileInput(element: HTMLInputElement, eventType: string, gameObject: string, method: string){
        element.addEventListener(eventType, (event: Event) => {
            console.log(method + " called with element " + element.type 
                        + " with id " + element.id);

            var files = (event.target as HTMLInputElement).files as FileList;
            console.log("files retrieved");

            var img = files[0];
            console.log("img retrieved?");

            if (img){
                const reader = new FileReader();
                console.log("FileReader instantiated");

                reader.onload = function(e){
                    const base64String = ((e.target as FileReader).result as string).slice(22);
                    console.log(base64String.slice(0, 20) + "...");

                    
                    window.gameInstance.SendMessage(gameObject, method, base64String);    
                }

                reader.readAsDataURL(img);
            }
            else {
                console.log("no image");
            }
        });
    }

    /**
     * Adds a "clear" function to a file input element, clearing any
     * attached files.
     * 
     * @param element the element to add a function to
     * @param eventType the event type to react to
     * @param gameObject the GameObject in Unity to send a message to
     * @param method the method that gameObject calls
     */
    addUploadClearFunction(element: HTMLInputElement, eventType: string){
        element.addEventListener(eventType, () => {
            element.value = ''; 
        });
    }
        //#endregion
    //#endregion
}