import { Component } from '@angular/core';
import { Sidebar } from "../sidebar/sidebar";
import { Api } from '../../services/api';

@Component({
  selector: 'app-download-list',
  imports: [],
  templateUrl: './download-list.html',
  styleUrl: './download-list.css'
})
export class DownloadList {

  allDownloads: any = []

  constructor(private api: Api){}

  ngOnInit(){
    this.getAllDownloadList()
  }

  getAllDownloadList(){
    this.api.allDownloadListAPI().subscribe((res:any)=>{
      this.allDownloads = res
      console.log(this.allDownloads);
      
    })
  }

}
