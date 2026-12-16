
const scenes=[
['Remittance matched','The sample payment is linked to the original claim. The original charge is retained for comparison.'],
['$15 to investigate','Allowed $120 minus $85 paid and $20 patient responsibility leaves $15. The $90 billed-to-allowed adjustment is separate. The remaining difference is not a confirmed underpayment.'],
['Draft ready for staff review','The sample draft asks for clarification about the $15 difference. A staff member would review it before anything is sent. This demo sends nothing.'],
['Reply linked to the claim','The simulated reply is matched to DEMO-014, and the claim stays open until the payment or adjustment is verified.']];
const buttons=[...document.querySelectorAll('[data-stage]')];
buttons.forEach((b,i)=>b.addEventListener('click',()=>{buttons.forEach((x,k)=>x.setAttribute('aria-pressed',String(i===k)));document.querySelector('#result-title').textContent=scenes[i][0];document.querySelector('#result-text').textContent=scenes[i][1];}));
