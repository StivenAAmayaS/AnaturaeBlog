import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ClassAttributor } from 'parchment';
import Quill from 'quill';

@Component({
  selector: 'app-rich-text-editor',
  templateUrl: './rich-text-editor.component.html',
  styleUrl: './rich-text-editor.component.css'
})
export class RichTextEditorComponent implements OnInit {

  @Input() control!: FormControl;

  modules = {
      toolbar: {
        container: [
          [{ font: ['roboto', 'serif', 'monospace', 'arial', 'times-new-roman'] }],
          ['bold', 'italic', 'underline', 'strike'],
          [{ header: [1, 2, 3, false] }],
          [{ list: 'ordered' }, { list: 'bullet' }],
          [ 'blockquote'],
          [{ align: [] }],
          ['link', 'image', "video"],
          ['clean']
        ],
        // handlers: {
          // image: imageHandler
        // }
      },
  };

  //  ngOnInit(): void {
  //   const FontAttributor = new ClassAttributor('font', 'ql-font', {
  //     scope: Quill.import('parchment').Scope.INLINE,
  //   });

  //   console.log(FontAttributor);

  //   Quill.register(FontAttributor, true);
  //   // Quill.register(CustomImageBlot);
  // }


  ngOnInit(): void {

  }
}
