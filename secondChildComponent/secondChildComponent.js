import { LightningElement, api } from 'lwc';

export default class SecondChildComponent extends LightningElement {
    @api updateValue;
    value = 0;
    @api handleaddupdatevalue()
    {
        this.value  = this.value + parseInt(this.updateValue);
    }
}