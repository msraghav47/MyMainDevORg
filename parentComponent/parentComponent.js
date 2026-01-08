import { LightningElement, track } from 'lwc';

export default class ParentComponent extends LightningElement {
    @track value = 0;

    handleSub()
    {
        if(this.value>0)
            this.value = this.value - 1;
    }

    handleAdd()
    {
        this.value = this.value + 1;
    }

    handleMultiply(event)
    {
        if(this.value>0)
            this.value = this.value * event.detail;
    }
}