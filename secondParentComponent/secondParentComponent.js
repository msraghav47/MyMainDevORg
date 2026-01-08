import { LightningElement } from 'lwc';

export default class SecondParentComponent extends LightningElement {
    addValue = 0;
    handleChange(event)
    {
        this.addValue = event.target.value;
    }

    handleAdd()
    {
        //const childcmp = this.template.querySelector('c-second-child-component');
        //childcmp.handleaddupdatevalue();
        this.template.querySelector('c-second-child-component').handleaddupdatevalue();
    }
}