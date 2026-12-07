import { useState, useMemo } from 'react';
import { TRANSPORT_DATA } from '../data/campusData';
import { estimateCabFare } from '../utils/calculations';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function TransportPage() {
  const [distance, setDistance] = useState(4.8);
  const [vehicleType, setVehicleType] = useState('auto');
  const [isPeakHour, setIsPeakHour] = useState(false);

  const fare = useMemo(
    () => estimateCabFare(distance, vehicleType, isPeakHour),
    [distance, vehicleType, isPeakHour]
  );

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transport & Cab Fare Estimator</h1>
          <p className="page-subtitle">
            College bus timings, campus shuttles, nearest transit hubs, and estimated auto/cab fares.
          </p>
        </div>
      </div>

      <div className="alert alert-info">
        <span>
          <strong>Sample Timetable Notice:</strong> Schedules and fares shown below are static sample campus data for planning and demonstration (not live GPS/real-time availability).
        </span>
      </div>

      <section className="card">
        <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>College Bus Timings</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Morning Arrival</th>
                <th>Evening Departure</th>
                <th>Fare / Pass</th>
              </tr>
            </thead>
            <tbody>
              {TRANSPORT_DATA.collegeBuses.map((bus) => (
                <tr key={bus.route}>
                  <td style={{ fontWeight: 600 }}>{bus.route}</td>
                  <td>{bus.morning}</td>
                  <td>{bus.evening}</td>
                  <td><span className="badge badge-primary">{bus.fare}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid-2">
        <section className="card stack-md">
          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Campus Shuttles</h2>
            <div className="stack-sm">
              {TRANSPORT_DATA.shuttles.map((s) => (
                <div key={s.name} style={{ padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>{s.path}</div>
                  <span className="badge badge-success" style={{ marginTop: '0.4rem' }}>{s.frequency}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Nearby Railway & Bus Hubs</h2>
            <div className="stack-sm">
              {TRANSPORT_DATA.hubs.map((hub) => (
                <div key={hub.name} style={{ padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                  <div className="row-between">
                    <strong>{hub.name}</strong>
                    <span className="badge badge-info">{hub.distance}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                    Avg time: {hub.travelTime} • Best option: {hub.bestMode}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Cab & Auto Fare Estimator</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            Pick a preset destination or enter custom distance in kilometers.
          </p>

          <div className="row-wrap" style={{ marginBottom: '1rem' }}>
            {TRANSPORT_DATA.presetDestinations.map((dest) => (
              <Button
                key={dest.label}
                size="sm"
                variant={Number(distance) === dest.distance ? 'primary' : 'secondary'}
                onClick={() => setDistance(dest.distance)}
              >
                {dest.label}
              </Button>
            ))}
          </div>

          <InputField
            label="Distance (km)"
            name="distance"
            type="number"
            min="0.5"
            step="0.5"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />

          <InputField
            label="Vehicle Type"
            name="vehicleType"
            as="select"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            options={[
              { value: 'shared', label: 'Shared E-Rickshaw' },
              { value: 'auto', label: 'Auto Rickshaw' },
              { value: 'mini', label: 'Mini Cab' },
              { value: 'sedan', label: 'Sedan Cab' },
            ]}
          />

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={isPeakHour}
              onChange={(e) => setIsPeakHour(e.target.checked)}
            />
            Peak Hour / Rain Surge (+25%)
          </label>

          <div
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--color-surface-alt)',
              border: '1px solid var(--color-border-strong)',
            }}
          >
            <div className="kpi-title">Estimated {fare.vehicleLabel} Fare</div>
            <div className="kpi-value" style={{ color: 'var(--color-primary)' }}>
              ₹{fare.estimatedFare}
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
              Expected range: ₹{fare.minFare} – ₹{fare.maxFare} for {distance} km
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
