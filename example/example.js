import { LightningElement } from 'lwc';

export default class Example extends LightningElement {
    myValue = "Hiii World";
    handleChange(event)
    {
        this.myValue = event.target.value;
    }
}