
nota1 = float(input("Digite a primeira nota: "))
nota2 = float(input("Digite a segunda nota: "))

nota_minima = 18 - (nota1 + nota2)

print(f"\nNota mínima: {nota_minima:.2f}")

if nota_minima <= 10:
    for nota3 in range(max(0, int(nota_minima)), 11):
        if nota3 >= nota_minima:
            media = (nota1 + nota2 + nota3) / 3
            print(f"Se tirar {nota3}: média {media:.2f}")
else:
    print("Não é possível alcançar média 6.")
