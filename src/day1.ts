export default function dayModule(input: input){
	
	// This is awful but in my defense I don't care.
	// Part1 doesn't even work anymore bc I changed the
	// structure and didn't update it fully after doing part2
	// pls no bulli me.
	const map = {};
	let j = 0;
	for(const line of input.lines){
	  const id = Number(line)
	  if(id > 1000)
	    console.log(`${id} @ ${j}`);
	  if(!id)
	    continue;
	  if(map[id] == undefined)
	    map[id] = 1;
	  else
	    map[id]++;
	  j++
	}

	let first = {id: null, num: 0};
	let second = {id: null, num:0};
	let third = {id: null, num: 0};

	let first_least = {id: null, num: Number.MAX_SAFE_INTEGER};
	let second_least = {id: null, num: Number.MAX_SAFE_INTEGER};
	let third_least = {id: null, num: Number.MAX_SAFE_INTEGER};

	let i = 0;
	for(const id in map){
	  if(map[id] > first.num){
	    third = second;
	    second = first;
	    first.id = id;
	    first.num = map[id];
	  }
	  else if(map[id] > second.num){
	    third = second;
	    second.id = id;
	    second.num = map[id];
	  }
	  else if(map[id] > third.num){
	    third.id = id;
	    third.num = map[id];
	  }


	  if(map[id] <= first_least.num){
	    third_least.id = second_least.id;
	    third_least.num = second_least.num;
	    second_least.id = first_least.id;
	    second_least.num = first_least.num;
	    first_least.id = id;
	    first_least.num = map[id];
	    first_least.id > 1000 ? console.log(`${id}, ${first_least.id}`) : i++;
	  }
	  else if(map[id] <= second_least.num){
	    third_least.id = second_least.id;
	    third_least.num = second_least.num;
	    second_least.id = id;
	    second_least.num = map[id];
	  }
	  else if(map[id] <= third_least.num){
	    third_least.id = id;
	    third_least.num = map[id];
	  }
	}

	console.log(`${first.id}, ${second.id}, ${third.id} | ${first.id*second.id*third.id}`);
	console.log(`${first_least.id}, ${second_least.id}, ${third_least.id} | ${first_least.id*second_least.id*third_least.id}`);

}