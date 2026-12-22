import { Worker } from '@notionhq/workers'
const worker = new Worker(); export default worker
worker.customBlock('interviewScorecard', {
  path:'./blocks/hello-world', command:'npx vite build', output:'dist', name:'Interview Scorecard', description:'Review Ashby applications and submit structured interview feedback.', icon:{type:'emoji',emoji:'📝'}, slashCommand:'interview-scorecard', version:1,
  grants:[{action:'page.read',resource:'data_source:applications'},{action:'page.read',resource:'data_source:scores'},{action:'page.insert',resource:'data_source:scores'}],
  dataSources:{applications:{name:'Ashby applications',properties:{name:{name:'Candidate',type:'title'},stage:{name:'Current Stage',type:'rich_text'},status:{name:'Status',type:'select'}}},scores:{name:'Interview scorecards',properties:{title:{name:'Scorecard',type:'title'},application:{name:'Application',type:'relation'},interviewer:{name:'Interviewer',type:'rich_text'},stage:{name:'Interview stage',type:'rich_text'},skills:{name:'Role skills',type:'number'},problem:{name:'Problem solving',type:'number'},communication:{name:'Communication',type:'number'},collaboration:{name:'Collaboration',type:'number'},recommendation:{name:'Recommendation',type:'select'},notes:{name:'Evidence and notes',type:'rich_text'}}}}
})
