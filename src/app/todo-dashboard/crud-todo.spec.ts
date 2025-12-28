import { TestBed } from '@angular/core/testing';

import { CRUDTodo } from './crud-todo';

describe('CRUDTodo', () => {
  let service: CRUDTodo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CRUDTodo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
