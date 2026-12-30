document.getElementById("cal-button").addEventListener("click",function(event){
    event.preventDefault();

    //
    
    //Get required element from section1
    const name = document.getElementById("empName");
    const id = document.getElementById("empId");
    const employeeName = name.value.trim();    
    const employeeId = id.value.trim();

    //Get required elements from section2 
    const hours = document.getElementById("hoursWorked");
    const hRate = document.getElementById("hourlyRate");
    const hoursWorked = parseFloat(hours.value)||0;
    const hourlyRate = parseFloat(hRate.value)||0;
    let overTime = 0;
    let overTimePay = 0;

    if(hoursWorked > 40){
        overTime = hoursWorked-40;
    }

    //Set the choice from overtime selection option
    const overtimeSelect = document.getElementById("inputGroupSelect03");
    const selectedValue = overtimeSelect.value;

    let overtimeMultiplier = 1; //Default
    
    if(selectedValue == 1){
        overtimeMultiplier = 1.25;
    }else if(selectedValue == 2){
        overtimeMultiplier =1.5;
    }else if(selectedValue ==3){
        overtimeMultiplier = 2.0;
    }

    //Get required elements from section3 
    const bonusInput = document.getElementById("bonus");
    const netRateInput = document.getElementById("netRate");
    const deductionInput = document.getElementById("fixedDeduction");

    const bonus =parseFloat(bonusInput.value) || 0;
    const netRate = parseFloat(netRateInput.value)||0;
    const fixedDeduction = parseFloat(deductionInput.value) ||0;

    //Calculate overTimePay
    
    if(overTime > 0){
        overTimePay = overTime*(hourlyRate*overtimeMultiplier);
    }

    //Calculate regularPay, grossPay, netPay
    const regularPay = (hoursWorked-overTime)*hourlyRate;
    const grossPay =regularPay + overTimePay + bonus;
    const netPay = grossPay * (netRate/100) - fixedDeduction;

    // Display
    const empTable = document.getElementById("empty-table");
    empTable.innerHTML = "";
    const table = document.getElementById("payslipTable");
    table.innerHTML = "";
    const rowOne = table.insertRow(-1);
    const rowTwo = table.insertRow(-1);
    const rowThree = table.insertRow(-1);
    const rowFour = table.insertRow(-1);
    const rowFive = table.insertRow(-1);
    const rowSix = table.insertRow(-1);
    const rowSeven = table.insertRow(-1);
    const rowEight = table.insertRow(-1);


    rowOne.innerHTML = '<td>Employee Name: ' + employeeName + '</td>';
    rowTwo.innerHTML = '<td>Employee ID: ' + employeeId + '</td>';
    rowThree.innerHTML = '<td>Hours Worked: ' + hoursWorked + ' (including overtime: ' + overTime + ')</td>';
    rowFour.innerHTML = '<td>Regular Pay: € ' + regularPay.toFixed(2) + '</td>';
    rowFive.innerHTML = '<td>Overtime Pay: € ' + overTimePay.toFixed(2) + '</td>'
    rowSix.innerHTML = '<td>Bonus Pay: € ' + bonus.toFixed(2) + '</td>'
    rowSeven.innerHTML = '<td>Gross Pay: € ' + grossPay.toFixed(2) + '</td>';
    rowEight.innerHTML = '<td>Net Pay: € ' + netPay.toFixed(2) + '</td>';

})