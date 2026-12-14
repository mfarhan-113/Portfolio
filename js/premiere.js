
const scenes=[
['Remittance matched','The 835 payment line has been linked to its encounter and service line. The original charge is retained for reference.'],
['$15 to investigate','Allowed $120 minus $85 paid and $20 patient responsibility leaves $15. The $90 billed-to-allowed adjustment is separate. The remaining difference is not a confirmed underpayment.'],
['Draft ready for staff review','The draft asks the payer to clarify the $15 variance, backed by the encounter and remittance. A staff member reviews and sends it. This preview sends nothing.'],
['Reply linked to the claim','The simulated reply is matched to DEMO-014, and the claim stays open until the payment or adjustment is verified.']];
const buttons=[...document.querySelectorAll('[data-stage]')];
buttons.forEach((b,i)=>b.addEventListener('click',()=>{buttons.forEach((x,k)=>x.setAttribute('aria-pressed',String(i===k)));document.querySelector('#result-title').textContent=scenes[i][0];document.querySelector('#result-text').textContent=scenes[i][1];}));
