def menu(choices, title="Nel's Menu", prompt="Choose your item:"):
    print(title)
    print(len(title) * "-")
    
    i = 1
    for c in choices:
        print(i, c)
        i = i + 1
    
    while True:
        choice = input(prompt)

        allowed_answers = []
        for a in range(i, len(choices) + 1):
            allowed_answers.append(str(a))

        allowed_answers.append("X")
        allowed_answers.append("x")
        
        if choice in allowed_answers:
            if choice == "X" or choice == "x":
                break
            else:
                answer = choices[int(choice) - 1]
                break
        else:
            print("enter number from 1 to ", len(choices))
            answer = ""
    return answer

    