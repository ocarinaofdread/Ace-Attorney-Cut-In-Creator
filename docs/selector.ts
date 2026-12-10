import { AAICStyle } from './style_aaic.js';
import { AJTDDStyle } from './style_ajtdd.js';
import { DSStyle } from './style_ds.js';
import { Style } from './style.js';

const AAIC: AAICStyle = new AAICStyle;
const AJTDD: AJTDDStyle = new AJTDDStyle;
const DS: DSStyle = new DSStyle;
const styles: Style[] = [ AAIC, AJTDD, DS ];
var currentStyle: Style;

const styleDropdown = document.getElementById("style") as HTMLSelectElement | null;

// If styleDropdown is not null (which it won't be), add an
// event listener to load a style whenever it is selected from
// styleDropdown
if (styleDropdown) {
    styleDropdown.addEventListener("change", () => {        
        for (var i = 0; i < styles.length; i++){
            (styles[i] as Style).unload();
        }

        var selectedValue = styleDropdown.value;
        switch(selectedValue){
            case "AAIC":
                currentStyle = AAIC;
                AAIC.load();
                break;
            case "AJTDD":
                currentStyle = AJTDD;
                AJTDD.load();
                break;
            case "DS":
                currentStyle = DS;
                DS.load();
                break;
        }
    });
}

window.StyleListener = {
    updateDropdowns : function(options: string[]){
        currentStyle.updateDropdown('#leftDropdown', options);
        currentStyle.updateDropdown('#rightDropdown', options);
    },

    changeLayout : function(type: string){
        currentStyle.changeLayout(type);
    },

    rendererUpdate : function(updateText: string){
        currentStyle.logCode.innerHTML = updateText;
    },

    getCurrentStyleId : function(){
        return currentStyle.styleId;
    }
};
