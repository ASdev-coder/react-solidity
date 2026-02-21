import { useState } from "react";
import { ethers } from "ethers";
import Button from "./components/Button/Button";

const contractAddress = "0xFFbEA8fb99690ca1B42564fF6CA3362Ac6A3F484";

const abi = [
  {
    inputs: [],
    name: "deposit",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "getAllDonators",
    outputs: [{ internalType: "address[]", name: "", type: "address[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getBalance",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getOwner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getTopDonator",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
];

const styles = {
  app: {
    padding: "40px",
    fontFamily: "Arial",
  },
  board: {
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#f5f5f5",
    width: "300px",
    textAlign: "center",
    marginBottom: "20px",
  },
  output: {
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "lightgray",
    width: "300px",
    textAlign: "center",
    wordBreak: "break-all",
    marginBottom: "10px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: "8px",
    borderRadius: "8px",
    backgroundColor: "lightgray",
    marginBottom: "6px",
    wordBreak: "break-all",
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
  }
};

function App() {
  const [account, setAccount] = useState("Not connected");
  const [balance, setBalance] = useState("0.0");
  const [donators, setDonators] = useState([]);
  const [topDonator, setTopDonator] = useState("");
  const [contract, setContract] = useState(null);
  const [isOwner, setIsOwner] = useState(false);

  async function connect() {
    if (!window.ethereum) return alert("Install MetaMask");

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();

    const userAddress = await signer.getAddress();
    setAccount(userAddress);

    const contractInstance = new ethers.Contract(contractAddress, abi, signer);
    setContract(contractInstance);

    const ownerAddress = await contractInstance.getOwner();
    setIsOwner(userAddress.toLowerCase() === ownerAddress.toLowerCase());
  }

  async function getBalance() {
    if (!contract) return;
    const bal = await contract.getBalance();
    setBalance(ethers.formatEther(bal));
  }

  async function deposit() {
    if (!contract) return;
    const tx = await contract.deposit({
      value: ethers.parseEther("0.1"),
    });
    await tx.wait();
    alert("Deposited!");
    getBalance();
  }

  async function withdraw() {
    if (!contract) return;
    const tx = await contract.withdraw();
    await tx.wait();
    alert("Withdrawn!");
    getBalance();
  }

  async function showDonators() {
    if (!contract) return;
    const list = await contract.getAllDonators();
    setDonators(list);
  }

  async function showTopDonator() {
    if (!contract) return;
    const top = await contract.getTopDonator();
    setTopDonator(top);
  }

  return (
    <div style={styles.app}>
      <div style={styles.center}>
        <h2 style={styles.board}>Donation Board</h2>
      </div>

      <Button onClick={connect}>Connect Wallet</Button>
      <div style={styles.output}>
        <b>Account:</b> {account}
      </div>

      <Button onClick={getBalance}>Get Balance</Button>
      <div style={styles.output}>
        <b>Balance:</b> {balance} ETH
      </div>

      <Button onClick={deposit}>Deposit 0.1 ETH</Button>

      <Button onClick={withdraw} disabled={!isOwner}>
        Withdraw
      </Button>

      <Button onClick={showDonators}>Show Donators</Button>
      <ul style={styles.list}>
        {donators.map((d) => (
          <li key={d} style={styles.listItem}>
            {d}
          </li>
        ))}
      </ul>

      <Button onClick={showTopDonator}>Show Top Donator</Button>
      {topDonator && <div style={styles.output}>{topDonator}</div>}
    </div>
  );
}

export default App;
