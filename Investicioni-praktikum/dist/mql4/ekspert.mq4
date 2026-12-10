//+------------------------------------------------------------------+
//| Ekspert savetnik sa jednom otvorenom pozicijom                   |
//| Ulaz: otvaranje tekućeg bara je bar 10 poena iznad prethodnog    |
//| Izlaz: profit pozicije veći od takeProfit ili manji od stopLoss  |
//+------------------------------------------------------------------+
#property strict

input double lots       = 0.1;            // veličina pozicije u lotovima
input double takeProfit = 100;            // profit u valuti depozita
input double stopLoss   = -100;           // gubitak u valuti depozita
input int    magic      = 27205;          // oznaka naloga ovog eksperta

int ticket = -1;                          // -1 znači da nema otvorene pozicije

int OnInit()
{
   ticket = -1;
   return(INIT_SUCCEEDED);
}

void OnTick()
{
   if(ticket < 0)
   {
      // nema pozicije, proveravamo uslov za ulaz
      if(Open[1] + 10 * Point <= Open[0])
         ticket = OrderSend(Symbol(), OP_BUY, lots, Ask, 10, 0, 0, "", magic, 0, clrNONE);
   }
   else
   {
      // postoji pozicija, proveravamo uslov za izlaz
      if(!OrderSelect(ticket, SELECT_BY_TICKET)) { ticket = -1; return; }
      if(OrderCloseTime() > 0) { ticket = -1; return; } // nalog je već zatvoren, na primer ručno

      double profit = OrderProfit();
      if(profit > takeProfit || profit < stopLoss)
      {
         if(OrderClose(ticket, OrderLots(), Bid, 10, clrNONE)) ticket = -1;
         else Print("Greška pri zatvaranju, kod ", GetLastError());
      }
   }
}
