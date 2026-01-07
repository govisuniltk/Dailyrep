import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(allExercises: any[], searchKey: String): any[] {
    let result:any = [];
    if(!allExercises || searchKey == ""){
      return allExercises;
    }
    result = allExercises.filter((item:any)=>item.name.toLowerCase().includes(searchKey.toLocaleLowerCase())
    )
    return result;

  }

}
