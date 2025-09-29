import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('NotesVault');
  
  
  
  usernotes:string = "";
  tosave: string = "";
  toshow: string = "";

  uniquenotekey:string="";

  //array to save values
  notes: string[] = [];

  show(){
    
      //loop to save all data in an array
      let i;
      for(i=0;i<=localStorage.length-1;i++){
        //receiving the key 
        const keyrec = localStorage.key(i);
        //checking the null 
        if(keyrec!=null){
          const value = localStorage.getItem(keyrec);
          if(keyrec.startsWith("note") && value!=null)
            {
              this.notes.push(value);
            }
        }
        
    

    }
  }


  //function to execute when save button is clicked
  //what is it gonna do?
  //saves data in local storage
  savetolocal(){
    this.tosave = this.usernotes;
    localStorage.setItem("note-"+this.uniquenotekey,this.tosave);
  }

}
