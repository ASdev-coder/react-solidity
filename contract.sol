// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;


contract DonationBoard{

    address private owner;
    uint private balance;

    modifier onlyOwner() {
        require(msg.sender == owner, "Only Owner Can Call This Function");
        _;
    }

    constructor(){
        owner = msg.sender;
    }

    mapping (address => uint) private donations;
    address[] private donators;

    function deposit() public payable {
        require(msg.value >= 0.05 ether, "Minimul amount to deposit 0.05");

        if (donations[msg.sender] == 0) {
            donators.push(msg.sender);
        }

        donations[msg.sender] += msg.value;

        balance += msg.value;
    }

    function withdraw() public onlyOwner{
        require(balance > 0, "Balance is empty");

        (bool isSuccess, ) = payable(owner).call{value: balance}("");

        require(isSuccess, "Transfer failed");

        balance = 0;
    }

    function getBalance() view public returns(uint){
        return balance;
    }

    function getAllDonators() view public returns(address[] memory){
        require ( donators.length > 0, "No donators");

        return donators;
    }

    function getTopDonator() view public returns (address) {
        require ( donators.length > 0, "No donators");

        address topDonater;
        uint topDonation = 0;

        for(uint i = 0; i < donators.length; i++) {
            if(donations[donators[i]] > topDonation){
                topDonation =donations[donators[i]];
                topDonater = donators[i];
            }
        }

        return topDonater;
    }

    function getOwner() public view returns(address){
        return owner;
    }

}

// Donation Board

// Ваша задача — реализовать смарт-контракт и подключить к нему фронтенд.

// Контракт должен содержать:
// владельца (owner), который устанавливается в конструкторе;
// mapping(address => uint) для хранения суммы пожертвований каждого пользователя;
// массив адресов всех донаторов;
// функцию deposit() payable, которая позволяет отправлять ETH в контракт (минимум 0.05 ETH);
// функцию withdraw(), которую может вызвать только владелец;
// функцию getBalance() view, возвращающую баланс контракта;
// функцию getAllDonators() view, возвращающую массив адресов;
// функцию getTopDonator() view, возвращающую адрес того, кто пожертвовал больше всего.
// Контракт должен корректно обрабатывать ошибки через require.

