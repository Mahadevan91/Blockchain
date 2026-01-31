const SHA256 = require('crypto-js/sha256');

class Block{ 
    constructor(index,timeStamp,data,previousHash=''){
        this.index = index;
        this.timeStamp = timeStamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
    }

    calculateHash(){
        return SHA256(this.index + this.timeStamp + this.previousHash + JSON.stringify(this.data)  ).toString();
    }
}

class Blockchain{
    constructor(){
        this.chain = [this.createGenesisBlock()];
    }

    createGenesisBlock(){
        return new Block(1,'28/01.2026','Genesis Block',0);
    }

    getLatestBlock(){
        return this.chain[this.chain.length - 1];
    }

    addBlock(newBlock){
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.hash = newBlock.calculateHash();
        this.chain.push(newBlock);
    }

    isValidBlock(){

        for(let i=1 ; i < this.chain.length ; i++){
            const currBlock = this.chain[i];
            const preBlock = this.chain[i-1];    
            if(currBlock.hash !== currBlock.calculateHash()){
                return false;
            }
            if(currBlock.previousHash !== preBlock.hash){
                return false;
            }
        }

        return true;
    }
}

let bc = new Blockchain();

bc.addBlock(new Block(1,'29/01.2026','BlockChain Creation'));
bc.addBlock(new Block(2,'30/01.2026','Project implementation'));

// console.log(JSON.stringify(bc, null, 2));

bc.chain[1].data = 'Helo World';
// bc.chain[1].hash = bc.chain[1].calculateHash();

// console.log(JSON.stringify(bc, null, 2));

console.log('validate Block: ' + bc.isValidBlock());
// console.log(bc);
console.log(JSON.stringify(bc, null, 2));


