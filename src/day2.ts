export default function dayModule(input: input){
  let curState = 0;
  let distance = 0;

  for(const char of input.rawInput){
  	const destination = char == 'r' ? 0
  		: char == 'o' ? 1
  		: char == 'y' ? 2
  		: char == 'g' ? 3
  		: char == 'b' ? 4
  		: char == 'v' ? 5 : null;
  
  	if(destination == null)
  		continue;

  	if(destination - curState > 0)
  		distance += destination - curState;
  	else
  		distance += (destination - curState + 6) % 7

  	curState = destination;
  }

  console.log(distance);
}
/*
r 0 (start + finish + 6)
o 1 
y 2
g 3
b 4
v 5

o->o
1-1 + 6 = 6

o->y (dest - start + 6 % 7)
2 - 1 + 6 % 7

if(dest - star >= 0, dest-start)
else
	dest - start + 6 % 7
	*/