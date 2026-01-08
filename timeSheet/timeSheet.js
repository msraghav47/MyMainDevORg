import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Resources from "@salesforce/resourceUrl/TimeSheet";
import getAllDeveloper from '@salesforce/apex/DeveloperHandler.getAllDeveloper';
import getDeveloper from '@salesforce/apex/DeveloperHandler.getDeveloper';
import updateStatus from '@salesforce/apex/DeveloperHandler.updateStatus';
import updateDay from '@salesforce/apex/DeveloperHandler.updateDay';
import getDaysDetail from '@salesforce/apex/DeveloperHandler.getDaysDetail';
import getCurrentDay from '@salesforce/apex/DeveloperHandler.getCurrentDay';
import getDetail from '@salesforce/apex/DeveloperHandler.getDetail';
import addTask from '@salesforce/apex/DeveloperHandler.addTask';
import getTotalTime from '@salesforce/apex/DeveloperHandler.getTotalTime';
export default class TimeSheet extends LightningElement {
    login = Resources + '/TimeSheet/LOGIN.png';
    background = Resources + '/TimeSheet/BACKGROUND.jpg';
    plusIcon = Resources + '/TimeSheet/plusIcon.png';
    weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    astreaLogo = Resources + '/TimeSheet/ASTREAITLogo.png';
    categoryOptions = [{"label":"Trailhead","value":"Trailhead"},{"label": "Training", "value":"Training"},{"label": "Self Study","value":"Self Study"},{"label": "Lunch","value":"Lunch"},{"label": "Task","value":"Task"},{"label": "Others","value":"Others"}];
    @track StatusDetail = [];
    @track currentTime;
    @track totalTime;
    @track detailList = [];
    @track status;
    @track userId = "";
    @track isShowButton;
    @track dev;
    @track day;
    @track password = "";
    @track devList = [];
    @track isloginContainer = true;
    @track isDashboardContainer = false;
    @track isShowStatusDetail = false;
    @track isShowSheet = true;
    @track isProfile = false;
    @track isEmpty;
    @track isShowModal = false;
    @track taskCategory;
    @track taskName;
    @track taskDuration;
    @track taskDescription;
    @track homeVariant = 'brand';
    @track statusVariant = 'Neutral';
    @track profileVariant = 'Neutral';
    connectedCallback()
    {
        getAllDeveloper().then(result => {
            this.devList = result;
        });
    }
    handleCategory(event)
    {
        this.taskCategory = event.target.value;
    }

    handleTaskName(event)
    {
        this.taskName = event.target.value;
    }

    handleTaskTime(event)
    {
        this.taskDuration = event.target.value;
    }

    handleTaskDescription(event)
    {
        this.taskDescription = event.target.value;
    }

    handleAddTask()
    {
        const isValidTime = /^([01]\d|2[0-3]):([0-5]\d)$/.test(this.taskDuration);
        if(!isValidTime)
        {
            this.showToast("Warning","Please enter valid time");
            return;
        }
        addTask({dayId:this.day.Id, tcat:this.taskCategory, tname:this.taskName, ttime:this.taskDuration, tdesc:this.taskDescription})
        .then(result => {
            if(result!=null && result.length>0)
            {
                this.detailList = result;
                this.isEmpty = false;
                this.isShowModal = false;
                getTotalTime({devId : this.dev.Id, dayName : this.day.Name})
                .then(result => {
                    this.totalTime = result + " Hrs";
                })
            }
        })
    }

    handleEmail(event)
    {
        this.userId = event.target.value;
    }


    handlePassword(event)
    {
        this.password = event.target.value;
    }
    showToast(title, message)
            {
                const event = new ShowToastEvent({
                    title: title,
                    message: 
                    message,
                });
                this.dispatchEvent(event);
            }
    handleLogin()
    {
        if(this.userId == "" || this.password == "")
        {
            this.showToast("Warning", "Please enter Company Email and Password");
            return;
        }
        getDeveloper({userId: this.userId, Password: this.password})
        .then(result => {
            if(result!=null)
            {
                this.dev = result;
                getCurrentDay({devId:this.dev.Id, day : this.weekdays[new Date().getDay()]})
                .then(result => {
                    if(result!=null)
                    {
                        this.day = result;
                        this.totalTime = this.day.Total_Time_in_Format__c + " Hrs";
                        getDetail({dayId : this.day.Id})
                        .then(result => {
                            if(result.length>0)
                            {
                                this.detailList = result;
                                this.isEmpty = false;
                            }
                            else
                            {
                                this.isEmpty = true;
                            }
                        })
                    }
                    if(this.dev.Status__c=="Punch In")
                        {
                            this.status = "Punch Out";
                            this.isShowButton = true;
                        }
                        else if(this.dev.Status__c == "None")
                        {
                            this.status = "Punch In";
                            this.isShowButton = true;
                        }
                        else
                        {
                            this.status = "None";
                            this.isShowButton = false;
                        }
                        this.isloginContainer = false;
                        this.isDashboardContainer = true;
                });
            }
            else
            {
                this.showToast("Warning", "Invalid Company Email Or Password");
            }
        });
    }

    handleProfile()
    {
        this.resetVariants();
        this.profileVariant = "brand";
        this.isShowStatusDetail = false;
        this.isProfile = true;
        this.isShowSheet = false;
    }

    handlePunch()
    {
        updateStatus({Eml : this.dev.User_Email__c,st : this.status})
        .then(result => {
            this.currentTime = this.getCurrentTimeInAMPM();
            console.log(this.currentTime);
            updateDay({devId : this.dev.Id, day : this.weekdays[new Date().getDay()],st : this.status, ctime : this.curentTime})
            .then(result => {
            if(this.status == "Punch Out")
            {
                    this.status = "None";
                    this.isShowButton = false;
            }
            else if(this.status == "Punch In")
            {
                    this.status = "Punch Out";
            }
        })
        })    
    }

    getCurrentTimeInAMPM() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
    
        // Convert to 12-hour format
        hours = hours % 12;
        hours = hours ? hours : 12; // Hour '0' should be '12'
    
        // Format minutes with leading zero if needed
        const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    
        return `${hours}:${formattedMinutes} ${ampm}`;
    }

    handleHome()
    {
        this.resetVariants();
        this.homeVariant = "brand";
        this.isShowSheet = true;
        this.isProfile = false;
        this.isShowStatusDetail = false;
    }

    handleLogout()
    {
        this.resetVariants();
        this.homeVariant = "brand";
        this.dev = {};
        this.day = {};
        this.StatusDetail = [];
        this.isloginContainer = true;
        this.isDashboardContainer = false;
        this.isShowStatusDetail = false;
        this.isShowSheet = true;
        this.isProfile = false;
    }
    resetVariants() {
        this.homeVariant = 'Neutral';
        this.statusVariant = 'Neutral';
        this.profileVariant = 'Neutral';
    }
    handleStatusDetail()
    {
        this.resetVariants();
        this.statusVariant = "brand";
        getDaysDetail({devId : this.dev.Id})
        .then(result => {
            console.log(result);
            this.StatusDetail = result;
            console.log(this.StatusDetail);
            if(this.StatusDetail!=null && this.StatusDetail.length>0)
            {
                this.isShowStatusDetail = true;
                this.isShowSheet = false;
                this.isProfile = false;
            }
        })
    }

    handleaddBtn()
    {
        this.isShowModal = true;
    }

    hideModalBox()
    {
        this.isShowModal = false;
    }
}