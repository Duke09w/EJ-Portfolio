# Read-only Windows host inventory. No serial numbers or account details.
$computer = Get-CimInstance Win32_ComputerSystem
$os = Get-CimInstance Win32_OperatingSystem
$cpu = Get-CimInstance Win32_Processor
[pscustomobject]@{
    Windows = $os.Caption
    Model = $computer.Model
    RAM_GiB = [math]::Round($computer.TotalPhysicalMemory / 1GB, 1)
    AvailableRAM_GiB = [math]::Round($os.FreePhysicalMemory / 1MB, 1)
    SystemDriveFree_GiB = [math]::Round((Get-PSDrive ($os.SystemDrive.TrimEnd(':'))).Free / 1GB, 1)
    Processor = $cpu.Name
    Cores = ($cpu.NumberOfCores | Measure-Object -Sum).Sum
    LogicalProcessors = $computer.NumberOfLogicalProcessors
    FirmwareVirtualization = $cpu.VirtualizationFirmwareEnabled
    SLAT = $cpu.SecondLevelAddressTranslationExtensions
    HypervisorPresent = $computer.HypervisorPresent
    HyperVTools = [bool](Get-Command New-VM -ErrorAction SilentlyContinue)
} | Format-List
