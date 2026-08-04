import {
  Clock,
  LogIn,
  LogOut,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";


export default function AttendanceCard() {

  return (
    <Card>

      {/* Status */}
      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">
            Status Absensi
          </p>

          <h2 className="mt-1 text-lg font-semibold">
            Belum Absen
          </h2>
        </div>


        <Badge>
          Belum
        </Badge>

      </div>


      {/* Time */}
      <div
        className="
          mt-6
          grid
          grid-cols-2
          gap-4
        "
      >

        <div
          className="
            rounded-xl
            bg-background
            p-4
          "
        >
          <div className="flex items-center gap-2">

            <LogIn
              size={18}
              className="text-success"
            />

            <span className="text-sm text-gray-500">
              Masuk
            </span>

          </div>


          <p className="mt-2 text-xl font-semibold">
            --:--
          </p>

        </div>



        <div
          className="
            rounded-xl
            bg-background
            p-4
          "
        >

          <div className="flex items-center gap-2">

            <LogOut
              size={18}
              className="text-danger"
            />

            <span className="text-sm text-gray-500">
              Keluar
            </span>

          </div>


          <p className="mt-2 text-xl font-semibold">
            --:--
          </p>

        </div>

      </div>


      {/* Button */}
      <div className="mt-6">

        <Button
          variant="success"
          fullWidth
        >
          <Clock size={18}/>
          Absen Masuk
        </Button>

      </div>


    </Card>
  );
}