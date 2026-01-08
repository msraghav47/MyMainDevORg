import { LightningElement, track } from 'lwc';

export default class DemoLWC extends LightningElement {
  @track Fname;
  @track Lname;
  @track fullName;
  getFName(event)
  {
     this.Fname=event.target.value;
  }
  getLName(event)
  {
    this.Lname=event.target.value;
  }
  get showFName()
  {
    return `${this.Fname} ${this.Lname}`.toUpperCase();
  }
}