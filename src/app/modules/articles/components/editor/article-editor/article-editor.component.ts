import { Component, ElementRef, EventEmitter, Input, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-article-editor',
  templateUrl: './article-editor.component.html',
  styleUrl: './article-editor.component.css'
})
export class ArticleEditorComponent implements OnInit {

  @Input() initialData?: any;
  @Output() formSubmit = new EventEmitter<any>();

  @ViewChildren('editable', { read : ElementRef }) editableFileds!: QueryList<ElementRef>;

  form!: FormGroup;

  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.form = this.fb.group({
      title: [ this.initialData?.title || '', Validators.required ],
      description: [ this.initialData?.description || '',  Validators.required ],
      tags: this.fb.array((this.initialData?.tags || []).map((tag: string )=> new FormControl(tag))),
      content: [ this.initialData?.content || '', Validators.required ]
    });

    console.log(this.form.value);

  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.editableFileds.forEach((field: ElementRef) => {
        const el = field.nativeElement as HTMLElement;
        const controlName = el.getAttribute('data-control');

        if (controlName) {
          const initialValue = this.form.get(controlName)?.value || '';
          el.innerText = initialValue;
        }
      });
    });
  }

  get contentControl(): FormControl {
    return this.form.get('content') as FormControl;
  }

  get tagsControl(): FormArray {
    return this.form.get('tags') as FormArray;
  }

  onEditableChange(event: Event, controlName: string): void {

    const input = (event.target as HTMLElement);

    // Extraer el texto sin saltos de línea
    let text = input.innerText?.replace(/\n/g, '') || '';

    // Actualizar el valor del control
    this.form.get(controlName)?.setValue(text);
  }

  onBeforeInput(event: InputEvent, controlName: string): void {

    const element = event.target as HTMLElement;
    const currentText = element.innerText || '';

    const inputType = event.inputType;
    const maxLength = controlName === 'title' ? 100 : 300;
    const selection = window.getSelection();
    const selectedTextLength = selection ? selection.toString().length : 0;
    const incomingText = event.data || '';
    const projectedLength = currentText.length - selectedTextLength + incomingText.length;

    const isLimited = projectedLength > maxLength;
    const isInitialSpace = incomingText === ' ' && currentText.trim().length === 0;
    const isEnter = inputType === 'insertParagraph';
    const isInsertPaste = inputType === 'insertFromPaste'


    if (isLimited || isInitialSpace || isEnter || isInsertPaste) {
      event.preventDefault();
      return;
    }
  }

  getLength(controlName: string): number {
    const value = this.form.get(controlName)?.value;

    return value.length;
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmit.emit(this.form.value);
    }
  }
}
