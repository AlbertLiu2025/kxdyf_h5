import { _decorator, Component, Node,sp } from 'cc';

import { State } from './State';

export class  StateMachine {
    _owner: any;
    _globalState: State;
    _currentState: State;
    _previousState: State;
    constructor(owner: any){
      this._owner = owner;
    }

    setCurrentState(s: State): void {
        this._currentState = s
    }

    setGlobalState(s: State): void {
         this._currentState = s
    }

    setPreviousState(s: State): void {
        this._currentState = s
    }

    getCurrentState() {
        return this._currentState
    }
  
    getGlobalState() {
        return this._currentState
    }

    getPreviousState() {
        return this._previousState
    }

    update(arg){
        if(this._globalState) {
             this._globalState.execute(this._owner, arg);
        }
    
        if (this._currentState){
            this._currentState.execute(this._owner,arg);
        }
    }

    handleMessage(msg: any): boolean {

        if( this._currentState !==null && this._currentState.onMessage(this._owner, msg)) {
            return true
         }
  
      
        if (this._globalState !== null && this._globalState.onMessage(this._owner, msg)) {
            return true
        }  

      return false
    }
  
    changeState(newState: State, ...arg) : void {
        if( this._currentState == newState ) {
            this._currentState.enter(this._owner, arg)
            return
        }

        if (this._currentState !== null && this._previousState === this._currentState){
            return
        }
  
        this._previousState = this._currentState

        if (this._currentState) {
            this._currentState.exit(this._owner)
        }
      

        this._currentState = newState;

        this._currentState.enter(this._owner, arg);
    }

    revertToPreviousState(...arg){
        if (this._previousState ){
            this.changeState(this._previousState, arg)
        }
    }
  
    isInState(st: State) : boolean{
        if (this._currentState == st ) {
             return true
        }
        return false
    }
  
}



