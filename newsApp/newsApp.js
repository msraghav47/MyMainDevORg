import { LightningElement, track, wire } from 'lwc';
import fetchNews from '@salesforce/apex/NEWSAPICLASS.fetchNews';
import newsimg from '@salesforce/resourceUrl/NewsApp';
import isValid from '@salesforce/apex/NEWSAPICLASS.isValid';
import authenticateAndSaveAPI from '@salesforce/apex/NEWSAPICLASS.authenticateAndSaveAPI';
export default class NewsApp extends LightningElement {
    @track page = 1;
    myimg = newsimg;
    @track selectedSource = '';
    @track NewsData = [];
    @track category = 'general';
    @track noNews = false;
    @track fromDate = '';
    @track toDate = '';
    @track filterType = 'category';
    @track isCategory = true;
    @track isSource = false;
    @track totalItems = 0;
    @track isFirstPage = true;
    @track isLastPage = false;
    @track apiKey = '';
    @track isAuthenticate = false;
    @track isAuthenticated = false;
    filterTypeOptions = [
        { label: 'Category', value: 'category' },
        { label: 'Source', value: 'source' }
    ];
    sourceOptions = [
        { label: 'Times of India', value: 'the-times-of-india' },
        { label: 'CNN News18', value: 'cnn-news18' },
        { label: 'BBC News', value: 'bbc-news' },
        { label: 'ABC News', value: 'abc-news' },
        { label: 'The Hindu', value: 'the-hindu' },
        { label: 'USA Today', value: 'usa-today' }
    ];
    get categoryOptions() {
        return [
            { label: 'General', value: 'general' },
            { label: 'Science', value: 'science' },
            { label: 'Business', value: 'business' },
            { label: 'Entertainment', value: 'entertainment' },
            { label: 'Health', value: 'health' },
            { label: 'Sports', value: 'sports' },
            { label: 'Technology', value: 'technology' }
        ];
    }
    connectedCallback()
    {
        isValid()
        .then(result=>{
            if(result == true)
            {
                this.isAuthenticate = false;
                this.getAllNews();
                this.isAuthenticated = true;
            }
            else
            {
                this.isAuthenticate = true;
                this.isAuthenticated = false;
            }
        })
        .catch(error=>{
            console.log(error);
        });
    }
    getAllNews()
    {
        console.log('myimg : '+this.myimg);
        fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
        .then(result=>{
            if(result.articles.length==0)
            {
                this.noNews = true;
            }
            else
            {
                this.totalItems = result.totalResults;
                if(100*this.page >= this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                else
                {
                    this.isLastPage = false;
                }
                this.noNews = false;
                this.formatData(result.articles);
            }
            
        })
        console.log('width : '+window.innerWidth);
    }
    handleCategoryChange(event) {
        this.category = event.detail.value;
        this.handleCategory(this.category);
    }
    handleCategory(event)
    {
        this.selectedSource = '';
        fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
        .then(result=>{
            if(result.articles.length==0)
            {
                this.noNews = true;
            }
            else
            {
                this.totalItems = result.totalResults;
                if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                else
                {
                    this.isLastPage = false;
                }
                console.log('length : '+result.articles.length);
                this.noNews = false;
                this.formatData(result.articles);
            }
        })
    }

    formatData(resp)
    {
        this.NewsData = resp.map((item,index) => {
            let id = `new_${index+1}`;
            let name = item.source.name;
            return {...item,id:id, name:name};
        })
    }
    handleSourceChange(event) {
        this.selectedSource = event.detail.value;
        this.category = '';
        fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
        .then(result=>{
            if(result.articles == null || result.articles.length==0)
            {
                this.noNews = true;
            }
            else
            {
                this.totalItems = result.totalResults;
                if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                else{
                    this.isLastPage = false;
                }
                console.log('length : '+result.articles.length);
                this.noNews = false;
                this.formatData(result.articles);
            }  
        })
    }
    handleFromDateChange(event) {
        this.fromDate = event.detail.value;
        let fd = new Date(this.fromDate);
        fd.setHours(0, 0, 0, 0);
        let today = new Date();
        today.setHours(0, 0, 0, 0);
        if(fd>today)
        {
            this.fromDate = '';
            alert('From Date can not be in future');
        }
        console.log('today : '+today);
        console.log('from date : '+this.fromDate);
    }

    handleToDateChange(event) {
        if(this.fromDate == ''|| this.fromDate == undefined||this.fromDate == null)
        {
            alert('Please select From Date');
            return;
        }
        this.toDate = event.detail.value;
        let td = new Date(this.toDate);
        td.setHours(0, 0, 0, 0);
        let today = new Date();
        today.setHours(0, 0, 0, 0);
        if(td>today)
        {
            this.toDate = '';
            alert('To Date can not be in future');
            return;
        }
        if(this.fromDate>this.toDate)
        {
            this.toDate = '';
            alert('From Date should be less than To Date');
            return;
            
        }
        fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
        .then(result=>{
            if(result.articles == null || result.articles.length==0)
            {
                this.noNews = true;
            }
            else
            {
                this.totalItems = result.totalResults;
                if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                else
                {
                    this.isLastPage = false;
                }
                console.log('length : '+result.articles.length);
                this.noNews = false;
                this.formatData(result.articles);
            }  
        })
        console.log('to date : '+this.toDate);
    }
    handleFilterTypeChange(event) {
        this.filterType = event.detail.value;
        if(this.filterType == 'category')
        {
            this.isCategory = true;
            this.category = 'general';
            this.selectedSource = '';
            this.isSource = false;
            fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
            .then(result=>{
                if(result.articles == null || result.articles.length==0)
                {
                    this.noNews = true;
                }
                else
                {
                    this.totalItems = result.totalResults;
                    if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                    else
                    {
                        this.isLastPage = false;
                    }
                    console.log('length : '+result.articles.length);
                    this.noNews = false;
                    this.formatData(result.articles);
                }  
            })
        }
        else
        {
            this.isCategory = false;
            this.selectedSource = 'the-times-of-india';
            this.category = '';
            this.isSource = true;
            fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
            .then(result=>{
                if(result.articles == null || result.articles.length==0)
                {
                    this.noNews = true;
                }
                else
                {
                    console.log('total results : '+result.totalResults);
                    this.totalItems = result.totalResults;
                    console.log('100*page : '+(100*this.page));
                    if(100*this.page >= this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                    else
                    {
                        this.isLastPage = false;
                    }
                    console.log('length : '+result.articles.length);
                    this.noNews = false;
                    this.formatData(result.articles);
                }  
            })
        }
        console.log('Selected Filter Type: ', this.filterType);
    }
    handleNext()
    {
        if(100*this.page < this.totalItems)
        {
            this.page = this.page+1;
            fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
            .then(result=>{
                if(result.articles == null || result.articles.length==0)
                {
                    this.noNews = true;
                }
                else
                {
                    this.totalItems = result.totalResults;
                    if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                    else
                    {
                        this.isLastPage = false;
                    }
                    console.log('length : '+result.articles.length);
                    this.noNews = false;
                    this.isFirstPage = false;
                    this.formatData(result.articles);
                }  
            })
        }
    }
    handlePrev()
    {
        if(this.page>1)
        {
            this.page = this.page-1;
            fetchNews({cat:this.category, Sources:this.selectedSource, fromDate:this.fromDate, toDate:this.toDate, page:this.page})
            .then(result=>{
                if(result.articles == null || result.articles.length==0)
                {
                    this.noNews = true;
                }
                else
                {
                    this.totalItems = result.totalResults;
                    if(100*this.page > this.totalItems)
                    {
                        this.isLastPage = true;
                    }
                    else
                    {
                        this.isLastPage = false;
                    }
                    console.log('length : '+result.articles.length);
                    this.noNews = false;
                    this.LastPage = false;
                    this.formatData(result.articles);
                    if(this.page == 1)
                    {
                        this.isFirstPage = true;
                    }
                }  
            })
        }
    }
    handleApiKeyChange(event)
    {
        this.apiKey = event.target.value;
    }
    handleAuthenticate()
    {
        if(this.apiKey.length == 0)
        {
            alert('Please enter API Key');
            return;
        }
        authenticateAndSaveAPI({apikey:this.apiKey})
        .then(result => {
            if(result == 'yes')
            {
                alert('Successfully Authenticated');
                this.getAllNews();
                this.isAuthenticated = true;
                this.isAuthenticate = false;
            }
            else
            {
                this.apiKey = '';
                alert(result);
            }
        })
        .catch(error => {
            alert(error);
        })
    }
    handleReAuthenticate()
    {
        this.isAuthenticated = false;
        this.isAuthenticate = true;
        this.isSource = false;
    }
}