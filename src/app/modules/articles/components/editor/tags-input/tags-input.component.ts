import { Component, Input } from '@angular/core';
import { FormArray, FormControl } from '@angular/forms';

@Component({
  selector: 'app-tags-input',
  templateUrl: './tags-input.component.html',
  styleUrl: './tags-input.component.css'
})
export class TagsInputComponent {

  @Input() tagsControl!: FormArray;
  tagInput = new FormControl('');

  addTag() {
    const value = this.tagInput.value?.trim();
    if (value && !this.tagsControl.value.includes(value)) {
      this.tagsControl.push(new FormControl(value));
      this.tagInput.reset();
      // this.tagInput.setValue('');
    }
  }

  removeTag(index: number) {
    this.tagsControl.removeAt(index);
  }

  log() {
    console.log(this.tagsControl.value);
  }
}
