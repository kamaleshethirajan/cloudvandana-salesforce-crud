module.exports = {
 Account:{label:"Accounts",fields:["Name","Phone","Website","Industry","Type","BillingCity"],required:["Name"]},
 Opportunity:{label:"Opportunities",fields:["Name","StageName","Amount","CloseDate","Probability","Type"],required:["Name","StageName","CloseDate"]},
 Lead:{label:"Leads",fields:["FirstName","LastName","Company","Email","Phone","Status","Title"],required:["LastName","Company"]},
 Contact:{label:"Contacts",fields:["FirstName","LastName","Email","Phone","Title","Department"],required:["LastName"]},
 Case:{label:"Cases",fields:["Subject","Status","Origin","Priority","Type","Reason"],required:["Subject","Status","Origin"]}
};