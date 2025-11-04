function Expanse(balance, totalExpense, setIsIncomeModalOpen, setIsModalOpen){
    return(
        <div>
              <div className="card balance">
          <h2>Wallet Balance: ₹<span>{balance}</span></h2>
          <button onClick={() => setIsIncomeModalOpen(true)}>+Add Income</button>
        </div>

        <div className="card expence">
          <h2>Expenses: <span>₹{totalExpense}</span></h2>
          <button onClick={() => setIsModalOpen(true)}>+Add Expense</button>
        </div>
        </div>
    )
}
export default Expanse; 